export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export type Keyframe = [position: number, value: number];

/** Piecewise-linear interpolation across sorted [position, value] keyframes. */
export function interpolate(progress: number, frames: Keyframe[]): number {
  if (frames.length === 0) return 0;
  if (progress <= frames[0][0]) return frames[0][1];
  const last = frames[frames.length - 1];
  if (progress >= last[0]) return last[1];

  for (let i = 0; i < frames.length - 1; i++) {
    const [p0, v0] = frames[i];
    const [p1, v1] = frames[i + 1];
    if (progress >= p0 && progress <= p1) {
      const t = p1 === p0 ? 0 : (progress - p0) / (p1 - p0);
      return lerp(v0, v1, t);
    }
  }
  return last[1];
}

/** Deterministic pseudo-random in [0, 1) from an integer seed. */
export function seeded(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}