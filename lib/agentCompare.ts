import type { AgentCompareResult } from "@/types/agentApi";

/** Per-channel difference that still counts as a matching pixel. This is
 * the same tolerance the converter's own quality meter uses, so an agent
 * score means the same thing as the scores quoted for the converter. */
export const COMPARE_TOLERANCE = 24;

/** Long-edge cap for the comparison render. Larger sources are scaled
 * down to this before scoring, so a huge image cannot stall the tab. */
export const COMPARE_MAX_EDGE = 2000;

export interface PixelScore {
  score: number;
  exactMatch: number;
  meanAbsError: number;
}

/** Score two same-size RGBA buffers against each other.
 * score: share of pixels whose worst channel differs by at most
 * COMPARE_TOLERANCE. exactMatch: share of pixels identical in all four
 * channels. meanAbsError: average absolute difference per channel,
 * 0 (identical) to 255. */
export function scorePixels(
  a: Uint8ClampedArray,
  b: Uint8ClampedArray,
): PixelScore {
  if (a.length !== b.length || a.length % 4 !== 0) {
    throw new Error("Pixel buffers must be the same size.");
  }
  const pixels = a.length / 4;
  if (pixels === 0) {
    throw new Error("Nothing to compare: the image is empty.");
  }
  let matching = 0;
  let exact = 0;
  let errorSum = 0;
  for (let i = 0; i < a.length; i += 4) {
    let worst = 0;
    for (let channel = 0; channel < 4; channel += 1) {
      const diff = Math.abs(a[i + channel] - b[i + channel]);
      errorSum += diff;
      if (diff > worst) worst = diff;
    }
    if (worst <= COMPARE_TOLERANCE) matching += 1;
    if (worst === 0) exact += 1;
  }
  return {
    score: matching / pixels,
    exactMatch: exact / pixels,
    meanAbsError: errorSum / a.length,
  };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("That image could not be decoded."));
    img.src = src;
  });
}

function renderToPixels(
  img: HTMLImageElement,
  width: number,
  height: number,
): Uint8ClampedArray {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("Canvas is not available in this browser.");
  }
  context.drawImage(img, 0, 0, width, height);
  try {
    return context.getImageData(0, 0, width, height).data;
  } catch {
    throw new Error(
      "That SVG references outside resources, so the browser will not let it be scored.",
    );
  }
}

/** Compare an SVG against a source image, entirely in the browser.
 * The SVG is rendered at the source image's size (long edge capped at
 * COMPARE_MAX_EDGE) and scored pixel by pixel against the source.
 * Accepts the SVG as text, and the image as a File, Blob, or URL. */
export async function compareSvgToImage(
  svg: string,
  image: File | Blob | string,
): Promise<AgentCompareResult> {
  if (typeof svg !== "string" || !svg.includes("<svg")) {
    throw new Error("The first argument must be SVG text.");
  }
  // Load the source through a blob URL, never straight from its address:
  // an image drawn from another origin (www versus apex counts) taints
  // the canvas and getImageData throws. Fetching first also turns a
  // cross-origin refusal into a clear error instead of a SecurityError.
  let imageBlob: Blob;
  if (typeof image === "string") {
    let response: Response;
    try {
      response = await fetch(image);
    } catch {
      throw new Error(
        "That image could not be fetched. Cross-origin hosts must allow CORS; download the image and pass the file instead.",
      );
    }
    if (!response.ok) {
      throw new Error(`Could not fetch that image (HTTP ${response.status}).`);
    }
    imageBlob = await response.blob();
  } else {
    imageBlob = image;
  }
  const imageUrl = URL.createObjectURL(imageBlob);
  const revokeImageUrl = true;
  const svgUrl = URL.createObjectURL(
    new Blob([svg], { type: "image/svg+xml" }),
  );
  try {
    const [source, rendered] = await Promise.all([
      loadImage(imageUrl),
      loadImage(svgUrl).catch(() => {
        throw new Error("That SVG could not be rendered.");
      }),
    ]);
    const naturalWidth = source.naturalWidth;
    const naturalHeight = source.naturalHeight;
    if (naturalWidth === 0 || naturalHeight === 0) {
      throw new Error("That image could not be decoded.");
    }
    const scale = Math.min(
      1,
      COMPARE_MAX_EDGE / Math.max(naturalWidth, naturalHeight),
    );
    const width = Math.max(1, Math.round(naturalWidth * scale));
    const height = Math.max(1, Math.round(naturalHeight * scale));
    const sourcePixels = renderToPixels(source, width, height);
    const renderedPixels = renderToPixels(rendered, width, height);
    const { score, exactMatch, meanAbsError } = scorePixels(
      renderedPixels,
      sourcePixels,
    );
    return {
      score,
      exactMatch,
      meanAbsError,
      width,
      height,
      tolerance: COMPARE_TOLERANCE,
    };
  } finally {
    URL.revokeObjectURL(svgUrl);
    if (revokeImageUrl) URL.revokeObjectURL(imageUrl);
  }
}
