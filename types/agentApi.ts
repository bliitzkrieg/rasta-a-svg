import type { PresetId } from "@/lib/presets";
import type { ExportFormat } from "@/types/vector";

/** Options for window.PNG2SVG.convert. */
export interface AgentConvertOptions {
  preset?: PresetId;
  format?: ExportFormat;
}

export interface AgentConvertResult {
  format: ExportFormat;
  fileName: string;
  content: string;
}

/** Result of window.PNG2SVG.compare. The SVG is rendered at the source
 * image's size (long edge capped at 2000 px) and scored pixel by pixel. */
export interface AgentCompareResult {
  /** Share of pixels matching the source within the tolerance, 0 to 1.
   * 1 means every pixel is within tolerance of the source. */
  score: number;
  /** Share of pixels identical to the source in all four channels. */
  exactMatch: number;
  /** Average absolute difference per channel, 0 (identical) to 255. */
  meanAbsError: number;
  /** Size the comparison was rendered at. */
  width: number;
  height: number;
  /** Per-channel difference that still counts as matching. */
  tolerance: number;
}

/** Client-side agent interface, exposed as window.PNG2SVG by the converter.
 * Everything runs in the visitor's browser; there is no server endpoint. */
export interface Png2SvgAgentApi {
  version: string;
  convert(
    input: File | Blob | string,
    options?: AgentConvertOptions,
  ): Promise<AgentConvertResult>;
  /** Score an SVG against its source image. Pass the SVG text and the
   * image as a File, Blob, or URL. Use it to check a conversion before
   * accepting it, or to pick between presets. */
  compare(
    svg: string,
    image: File | Blob | string,
  ): Promise<AgentCompareResult>;
}

declare global {
  interface Window {
    PNG2SVG?: Png2SvgAgentApi;
  }
}
