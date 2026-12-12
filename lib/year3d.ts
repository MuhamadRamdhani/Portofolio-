// Pure helpers for the 3D year scene (kept out of the component so they can be tested).

export function xOfTime(t: number, range: { t0: number; t1: number }): number {
  return -5 + (10 * (t - range.t0)) / (range.t1 - range.t0);
}

// Lanes fan out over the upper half around the career spine; weight (share of commits, 0..1) sets how far a lane stands out
export function ribbonOffset(index: number, count: number, weight: number): { y: number; z: number } {
  const a = Math.PI * (0.15 + (0.7 * index) / Math.max(1, count - 1));
  const r = 0.75 + 1.2 * Math.sqrt(Math.min(1, Math.max(0, weight)));
  return { y: Math.sin(a) * r, z: Math.cos(a) * r };
}

// WebGL can be missing or blocked; callers keep the static poster when this returns null
export function createRendererSafe<R>(
  canvas: HTMLCanvasElement,
  Renderer: new (opts: { canvas: HTMLCanvasElement; antialias: boolean; alpha: boolean }) => R,
): R | null {
  try {
    return new Renderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
}
