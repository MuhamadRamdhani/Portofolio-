import { describe, expect, test } from "vitest";
import { timelineRange } from "@/lib/history";
import { createRendererSafe, ribbonOffset, xOfTime } from "@/lib/year3d";

describe("year3d geometry", () => {
  test("xOfTime maps the timeline to -5..5", () => {
    const r = timelineRange();
    expect(xOfTime(r.t0, r)).toBe(-5);
    expect(xOfTime(r.t1, r)).toBe(5);
  });

  test("ribbonOffset places all 8 lanes at distinct points", () => {
    const pts = Array.from({ length: 8 }, (_, i) => ribbonOffset(i, 8, 0.5));
    const keys = new Set(pts.map((p) => `${p.y.toFixed(3)},${p.z.toFixed(3)}`));
    expect(keys.size).toBe(8);
  });

  test("every lane rises above the spine, so recent lanes never point downward", () => {
    for (let i = 0; i < 8; i++) expect(ribbonOffset(i, 8, 0).y).toBeGreaterThan(0.3);
  });

  test("lanes with more commits stand further from the spine", () => {
    const small = ribbonOffset(5, 8, 0.1), big = ribbonOffset(5, 8, 1);
    expect(Math.hypot(big.y, big.z)).toBeGreaterThan(Math.hypot(small.y, small.z) + 0.5);
    expect(Math.hypot(big.y, big.z)).toBeLessThanOrEqual(2);
  });
});

describe("Year3D falls back when WebGL fails", () => {
  test("createRendererSafe returns null when the renderer constructor throws", () => {
    class Broken { constructor() { throw new Error("WebGL unavailable"); } }
    expect(createRendererSafe({} as HTMLCanvasElement, Broken as never)).toBeNull();
  });

  test("createRendererSafe returns the renderer when construction works", () => {
    class Ok { constructor(public opts: { canvas: unknown }) {} }
    const r = createRendererSafe({} as HTMLCanvasElement, Ok as never) as unknown as Ok;
    expect(r).toBeInstanceOf(Ok);
  });
});
