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

/** Client-side agent interface, exposed as window.PNG2SVG by the converter.
 * Everything runs in the visitor's browser; there is no server endpoint. */
export interface Png2SvgAgentApi {
  version: string;
  convert(
    input: File | Blob | string,
    options?: AgentConvertOptions,
  ): Promise<AgentConvertResult>;
}

declare global {
  interface Window {
    PNG2SVG?: Png2SvgAgentApi;
  }
}
