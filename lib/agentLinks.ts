import { PRESETS, type PresetId } from "@/lib/presets";
import type { ExportFormat } from "@/types/vector";

/**
 * Query parameters an agent (or a person sharing a link) can use to open
 * the converter with work already queued. Everything is validated strictly:
 * anything unrecognized is dropped silently, so a bad link just opens the
 * plain converter.
 *
 * - image: an http(s) URL to an image the browser fetches and converts.
 * - preset: one of pixel-perfect, smaller-file, cricut, black-white.
 * - format: the primary download format, svg, eps, or dxf.
 */
export interface AgentParams {
  imageUrl?: string;
  preset?: PresetId;
  format?: ExportFormat;
}

const PRESET_IDS = new Set<string>(PRESETS.map((preset) => preset.id));
const FORMATS = new Set<string>(["svg", "eps", "dxf"]);
const IMAGE_MIME_TYPES = ["image/png", "image/jpeg", "image/webp"];
const EXTENSION_MIME_TYPES = new Map<string, string>([
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
]);

export function parseAgentParams(query: string): AgentParams {
  const params = new URLSearchParams(query);
  const out: AgentParams = {};

  const image = params.get("image");
  if (image) {
    try {
      const url = new URL(image);
      if (url.protocol === "http:" || url.protocol === "https:") {
        out.imageUrl = url.href;
      }
    } catch {
      // Not a URL: drop it.
    }
  }

  const preset = params.get("preset");
  if (preset && PRESET_IDS.has(preset)) {
    out.preset = preset as PresetId;
  }

  const format = params.get("format");
  if (format && FORMATS.has(format)) {
    out.format = format as ExportFormat;
  }

  return out;
}

/** Build a converter link with agent parameters. */
export function buildAgentLink(base: string, params: AgentParams): string {
  const query = new URLSearchParams();
  if (params.imageUrl) query.set("image", params.imageUrl);
  if (params.preset) query.set("preset", params.preset);
  if (params.format) query.set("format", params.format);
  const suffix = query.toString();
  if (!suffix) return base;
  return `${base}${base.includes("?") ? "&" : "?"}${suffix}`;
}

/** File name for an image fetched from a URL. Falls back to a plain name
 * when the URL has no usable file name. */
export function fileNameFromUrl(url: string): string {
  try {
    const pathname = new URL(url).pathname;
    const last = pathname.split("/").filter(Boolean).pop() ?? "";
    const decoded = decodeURIComponent(last);
    if (/^[\w\-.]+$/.test(decoded) && /\.(png|jpe?g|webp)$/i.test(decoded)) {
      return decoded;
    }
  } catch {
    // Fall through to the default name.
  }
  return "linked-image.png";
}

/** MIME type for a fetched image, from its content type first and the URL
 * extension as a fallback. Returns undefined when neither says anything
 * the converter accepts. */
export function mimeTypeForLinkedImage(
  url: string,
  contentType: string | null,
): string | undefined {
  const fromHeader = (contentType ?? "").split(";")[0].trim().toLowerCase();
  if (IMAGE_MIME_TYPES.includes(fromHeader)) return fromHeader;
  try {
    const pathname = new URL(url).pathname.toLowerCase();
    for (const [ext, mime] of EXTENSION_MIME_TYPES) {
      if (pathname.endsWith(ext)) return mime;
    }
  } catch {
    // No usable extension.
  }
  return undefined;
}
