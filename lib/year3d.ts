// Pure helpers for the 3D year scene (kept out of the component so they can be tested).

export function xOfTime(t: number, range: { t0: number; t1: number }): number {
  return -5 + (10 * (t - range.t0)) / (range.t1 - range.t0);
}

// Lanes sit on a ring around the career spine; three radii keep neighbours apart
export function ribbonOffset(index: number, count: number): { y: number; z: number } {
  const a = (index / count) * Math.PI * 2 + 0.3;
  const r = 1.05 + (index % 3) * 0.28;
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
