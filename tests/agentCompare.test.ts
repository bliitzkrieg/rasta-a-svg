import { describe, expect, it } from "vitest";
import { COMPARE_TOLERANCE, scorePixels } from "@/lib/agentCompare";

function pixels(...rgba: number[][]): Uint8ClampedArray {
  return new Uint8ClampedArray(rgba.flat());
}

describe("scorePixels", () => {
  it("scores identical buffers as a perfect match", () => {
    const a = pixels([10, 20, 30, 255], [0, 0, 0, 0]);
    expect(scorePixels(a, a)).toEqual({
      score: 1,
      exactMatch: 1,
      meanAbsError: 0,
    });
  });

  it("counts a pixel within tolerance as matching but not exact", () => {
    const a = pixels([100, 100, 100, 255]);
    const b = pixels([100 + COMPARE_TOLERANCE, 100, 100, 255]);
    const result = scorePixels(a, b);
    expect(result.score).toBe(1);
    expect(result.exactMatch).toBe(0);
    expect(result.meanAbsError).toBe(COMPARE_TOLERANCE / 4);
  });

  it("counts a pixel past tolerance in any channel as not matching", () => {
    const a = pixels([100, 100, 100, 255], [50, 50, 50, 255]);
    const b = pixels([100, 100, 100, 255 - COMPARE_TOLERANCE - 1], [50, 50, 50, 255]);
    const result = scorePixels(a, b);
    expect(result.score).toBe(0.5);
    expect(result.exactMatch).toBe(0.5);
  });

  it("rejects mismatched buffer sizes", () => {
    expect(() => scorePixels(pixels([0, 0, 0, 0]), pixels([0, 0, 0, 0], [1, 1, 1, 1]))).toThrow();
  });

  it("rejects empty buffers", () => {
    expect(() => scorePixels(new Uint8ClampedArray(0), new Uint8ClampedArray(0))).toThrow();
  });
});
