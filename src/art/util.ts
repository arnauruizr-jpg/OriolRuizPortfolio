/** Generador pseudoaleatori determinista (mateixa casa a cada visita i a cada render). */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STONE_TONES = ['#cbbb9c', '#d3c4a6', '#c2b090', '#d9cbb0', '#bca98a', '#c8b796', '#b9a684', '#d0bea0'];

export interface Stone { x: number; y: number; w: number; h: number; r: number; fill: string }

/** Parament de pedra irregular per cursos (filades), retallat després amb clipPath. */
export function stoneCourses(x0: number, y0: number, w: number, h: number, seed: number, scale = 1): Stone[] {
  const r = rng(seed);
  const out: Stone[] = [];
  let y = y0;
  while (y < y0 + h) {
    const ch = (16 + r() * 12) * scale;
    let x = x0 - r() * 30 * scale;
    while (x < x0 + w) {
      const sw = (22 + r() * 34) * scale;
      out.push({
        x: x + 1.2, y: y + 1.2 + r() * 2, w: sw - 2.4 - r() * 3, h: ch - 2.4 - r() * 3,
        r: 3 + r() * 5, fill: STONE_TONES[Math.floor(r() * STONE_TONES.length)],
      });
      x += sw;
    }
    y += ch;
  }
  return out;
}

/** Punt interpolat entre a i b. */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
