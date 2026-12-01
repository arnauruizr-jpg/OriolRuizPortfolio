/**
 * Materials library for the illustrations: stone, plaster, wood, terracotta tiles, glass, light.
 * The scenes are *baked* to WebP (scripts/bake-art.mjs), so we can afford heavy SVG filters
 * (turbulence + lighting) that would be too slow to run live in the browser.
 */
import type { ReactElement } from 'react';
import { rng } from './util';

/** Shared filter + gradient definitions. Include once per baked SVG. */
export function MaterialDefs() {
  return (
    <defs>
      {/* Rough dressed stone: displaced edges + fine bump lighting from the upper left */}
      <filter id="f-stone" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="4" seed="3" result="n1" />
        <feDisplacementMap in="SourceGraphic" in2="n1" scale="5" xChannelSelector="R" yChannelSelector="G" result="rough" />
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="9" result="n2" />
        <feDiffuseLighting in="n2" surfaceScale="2.4" diffuseConstant="1.05" lightingColor="#ffffff" result="light">
          <feDistantLight azimuth="215" elevation="58" />
        </feDiffuseLighting>
        <feComposite in="light" in2="rough" operator="in" result="lightIn" />
        <feBlend in="rough" in2="lightIn" mode="multiply" result="lit" />
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="21" result="n3" />
        <feColorMatrix in="n3" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0.9 0 0 0 -0.12" result="stain" />
        <feComposite in="stain" in2="lit" operator="in" result="stainIn" />
        <feBlend in="stainIn" in2="lit" mode="multiply" />
      </filter>
      {/* Lime plaster: soft mottling and hairline roughness */}
      <filter id="f-plaster" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" seed="5" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.22  0.55 0 0 0 -0.1" result="mott" />
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" result="g" />
        <feDiffuseLighting in="g" surfaceScale="1.1" diffuseConstant="1.05" lightingColor="#fff" result="lg">
          <feDistantLight azimuth="215" elevation="62" />
        </feDiffuseLighting>
        <feComposite in="lg" in2="SourceGraphic" operator="in" result="lgIn" />
        <feBlend in="SourceGraphic" in2="lgIn" mode="multiply" result="a" />
        <feComposite in="mott" in2="a" operator="in" result="mIn" />
        <feBlend in="mIn" in2="a" mode="multiply" />
      </filter>
      {/* Wood: stretched grain, knots, ageing */}
      <filter id="f-wood" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.22" numOctaves="5" seed="11" result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0.75 0 0 0 0.42  0.75 0 0 0 0.42  0.75 0 0 0 0.42  0 0 0 0 1" result="gray" />
        <feComposite in="gray" in2="SourceGraphic" operator="in" result="grayIn" />
        <feBlend in="SourceGraphic" in2="grayIn" mode="multiply" result="w" />
        <feTurbulence type="fractalNoise" baseFrequency="0.02 0.5" numOctaves="2" seed="4" result="fine" />
        <feDiffuseLighting in="fine" surfaceScale="0.7" diffuseConstant="1.25" lightingColor="#fff" result="fl">
          <feDistantLight azimuth="200" elevation="60" />
        </feDiffuseLighting>
        <feComposite in="fl" in2="w" operator="in" result="flIn" />
        <feBlend in="w" in2="flIn" mode="multiply" />
      </filter>
      {/* Terracotta: pitted fired clay */}
      <filter id="f-clay" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="8" result="n" />
        <feDiffuseLighting in="n" surfaceScale="1.6" diffuseConstant="1.05" lightingColor="#fff" result="l">
          <feDistantLight azimuth="215" elevation="55" />
        </feDiffuseLighting>
        <feComposite in="l" in2="SourceGraphic" operator="in" result="lIn" />
        <feBlend in="SourceGraphic" in2="lIn" mode="multiply" result="a" />
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="17" result="m" />
        <feColorMatrix in="m" type="matrix" values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  1.1 0 0 0 -0.25" result="mm" />
        <feComposite in="mm" in2="a" operator="in" result="mIn" />
        <feBlend in="mIn" in2="a" mode="multiply" />
      </filter>
      {/* Soft cast shadow / blur helpers */}
      <filter id="f-blur4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
      <filter id="f-blur10" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10" /></filter>
      <filter id="f-blur24" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="24" /></filter>
      {/* Foliage: ragged edges */}
      <filter id="f-leaf" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed="6" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="B" />
      </filter>
      {/* Film grain */}
      <filter id="f-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="13" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.16  0 0 0 0 0.1  0 0 0 0.16 0" />
      </filter>
      {/* Per-stone shading (objectBoundingBox) */}
      <linearGradient id="g-stone-shade" x1="0" y1="0" x2="0.7" y2="1">
        <stop offset="0" stopColor="#fff6e0" stopOpacity="0.30" />
        <stop offset="0.45" stopColor="#fff6e0" stopOpacity="0" />
        <stop offset="1" stopColor="#2a2016" stopOpacity="0.38" />
      </linearGradient>
      <linearGradient id="g-wood-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff0d0" stopOpacity="0.22" />
        <stop offset="0.4" stopColor="#fff0d0" stopOpacity="0" />
        <stop offset="1" stopColor="#1c120a" stopOpacity="0.45" />
      </linearGradient>
      <linearGradient id="g-down-shadow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1e140c" stopOpacity="0.55" />
        <stop offset="1" stopColor="#1e140c" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="g-up-shadow" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#1e140c" stopOpacity="0.5" />
        <stop offset="1" stopColor="#1e140c" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="g-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff0c4" stopOpacity="0.95" />
        <stop offset="0.35" stopColor="#ffd88a" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ffd88a" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

const STONE_PALETTE = [
  '#c9b693', '#bfa985', '#d3c2a0', '#b59f7c', '#cdbb98', '#a99478', '#d8c8a8', '#bba58a',
  '#c4ae8c', '#b0997a', '#d0bd9a', '#a8967c', '#c2a98a', '#cfb99a',
];

export interface MasonryOpts {
  seed: number;
  /** Mean course height in px. */
  course?: number;
  /** Mean stone length in px. */
  length?: number;
  palette?: string[];
  /** Fraction of stones that get a darker, weathered tone. */
  weathered?: number;
  /** Mortar colour shown between the stones. */
  mortar?: string;
  /** 0..1: lighten the whole wall (screen blend) for sunlit stone. */
  lift?: number;
}

/** Irregular rubble masonry (opus incertum) laid in rough courses. Mortar shows in the gaps. */
export function Masonry({ x, y, w, h, opts }: { x: number; y: number; w: number; h: number; opts: MasonryOpts }): ReactElement {
  const r = rng(opts.seed);
  const course = opts.course ?? 26;
  const length = opts.length ?? 54;
  const pal = opts.palette ?? STONE_PALETTE;
  const stones: ReactElement[] = [];
  let yy = y - 6;
  let k = 0;
  while (yy < y + h) {
    const ch = course * (0.72 + r() * 0.7);
    let xx = x - r() * length;
    while (xx < x + w) {
      const sw = length * (0.55 + r() * 0.95);
      const gap = 2.2 + r() * 1.6;
      const x0 = xx + gap / 2, x1 = xx + sw - gap / 2;
      const y0 = yy + gap / 2 + r() * 2, y1 = yy + ch - gap / 2 - r() * 2;
      const j = () => (r() - 0.5) * Math.min(ch, sw) * 0.18;
      const pts = [
        [x0 + 2 + j(), y0 + j() * 0.5],
        [(x0 + x1) / 2 + j(), y0 - 1 + j() * 0.4],
        [x1 - 2 + j(), y0 + j() * 0.5],
        [x1 + j() * 0.5, (y0 + y1) / 2 + j()],
        [x1 - 3 + j(), y1 + j() * 0.5],
        [(x0 + x1) / 2 + j(), y1 + 1 + j() * 0.4],
        [x0 + 3 + j(), y1 + j() * 0.5],
        [x0 + j() * 0.5, (y0 + y1) / 2 + j()],
      ];
      const d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} ` +
        pts.slice(1).map((p, i) => {
          const prev = pts[i];
          const cx = (prev[0] + p[0]) / 2 + (r() - 0.5) * 2, cy = (prev[1] + p[1]) / 2 + (r() - 0.5) * 2;
          return `Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
        }).join(' ') + 'Z';
      const weathered = r() < (opts.weathered ?? 0.16);
      const fill = weathered ? '#9c8a70' : pal[Math.floor(r() * pal.length)];
      stones.push(
        <g key={k++}>
          <path d={d} fill={fill} />
          <path d={d} fill="url(#g-stone-shade)" />
        </g>,
      );
      xx += sw;
    }
    yy += ch;
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={opts.mortar ?? '#6f604a'} />
      <g filter="url(#f-stone)">{stones}</g>
      {opts.lift ? <rect x={x} y={y} width={w} height={h} fill="#ffe7b0" opacity={opts.lift} style={{ mixBlendMode: 'screen' }} /> : null}
    </g>
  );
}

/** Dressed (squared) stone blocks in a course, e.g. quoins, window jambs and arches. */
export function DressedBlock({ x, y, w, h, seed, tone = '#d9ccb0' }: { x: number; y: number; w: number; h: number; seed: number; tone?: string }) {
  const r = rng(seed);
  const t = ['#dccfb3', '#d3c5a7', '#e0d4ba', '#cbbd9e'][Math.floor(r() * 4)] ?? tone;
  const c = 1.5 + r() * 1.2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={c} fill="#7a6a52" />
      <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx={c} fill={t} />
      <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx={c} fill="url(#g-stone-shade)" />
      <path d={`M${x + 2} ${y + 2} H${x + w - 2}`} stroke="#fff8e8" strokeOpacity="0.55" strokeWidth="1" />
    </g>
  );
}

/** A row of Arab (curved) clay roof tiles seen from the front, between two y values. */
export function TileRoof({ x0, x1, yTop, yBottom, seed, courses = 8, slopeLeft = 0, slopeRight = 0 }: {
  x0: number; x1: number; yTop: number; yBottom: number; seed: number; courses?: number; slopeLeft?: number; slopeRight?: number;
}) {
  const r = rng(seed);
  const tones = ['#b3643e', '#a95b38', '#c0734a', '#9d5333', '#b86a43', '#a45836'];
  const cells: ReactElement[] = [];
  // Course heights grow towards the eave (perspective)
  const weights = Array.from({ length: courses }, (_, i) => 1 + i * 0.22);
  const sum = weights.reduce((a, b) => a + b, 0);
  let y = yTop;
  let key = 0;
  for (let i = 0; i < courses; i++) {
    const hh = ((yBottom - yTop) * weights[i]) / sum;
    const tw = 15 + i * 0.9;
    const offset = (i % 2) * (tw / 2);
    const lx = x0 + slopeLeft * ((y - yTop) / (yBottom - yTop));
    const rx = x1 + slopeRight * ((y - yTop) / (yBottom - yTop));
    for (let x = lx - offset; x < rx; x += tw) {
      const a = Math.max(x, lx), b = Math.min(x + tw, rx);
      if (b - a < 2) continue;
      const tone = tones[Math.floor(r() * tones.length)];
      cells.push(
        <g key={key++}>
          <path d={`M${a} ${y} H${b} L${b - 0.8} ${y + hh} H${a + 0.8}Z`} fill={tone} />
          <path d={`M${a} ${y} H${b} L${b - 0.8} ${y + hh} H${a + 0.8}Z`} fill="url(#g-wood-shade)" opacity="0.8" />
          <path d={`M${a + 0.6} ${y} L${a + 0.4} ${y + hh}`} stroke="#5d2f1c" strokeOpacity="0.6" strokeWidth="1.3" />
          <path d={`M${a + (b - a) * 0.35} ${y + 1} L${a + (b - a) * 0.3} ${y + hh - 1}`} stroke="#e0a06c" strokeOpacity="0.35" strokeWidth="1.4" />
          {r() < 0.05 ? <ellipse cx={(a + b) / 2} cy={y + hh * 0.6} rx={(b - a) * 0.4} ry={hh * 0.22} fill="#6c7451" opacity="0.6" /> : null}
        </g>,
      );
    }
    // overlap shadow under each course
    cells.push(<rect key={`s${i}`} x={lx} y={y + hh - 2.2} width={rx - lx} height="2.6" fill="#3a1d10" opacity="0.5" />);
    y += hh;
  }
  return <g filter="url(#f-clay)">{cells}</g>;
}

/** Wood plank panel with grain, ageing, and vertical joints. */
export function WoodPlanks({ x, y, w, h, planks, base = '#7b5a40', seed }: { x: number; y: number; w: number; h: number; planks: number; base?: string; seed: number }) {
  const r = rng(seed);
  const pw = w / planks;
  const tones = [base, '#6f5139', '#84634a', '#775740', '#6a4c35'];
  return (
    <g>
      <g filter="url(#f-wood)">
        {Array.from({ length: planks }, (_, i) => (
          <rect key={i} x={x + i * pw} y={y} width={pw} height={h} fill={tones[Math.floor(r() * tones.length)]} />
        ))}
      </g>
      {Array.from({ length: planks }, (_, i) => (
        <g key={`j${i}`}>
          <rect x={x + i * pw} y={y} width={pw} height={h} fill="url(#g-wood-shade)" opacity="0.7" />
          {i > 0 ? <line x1={x + i * pw} y1={y} x2={x + i * pw} y2={y + h} stroke="#1c120a" strokeOpacity="0.85" strokeWidth="1.8" /> : null}
          {i > 0 ? <line x1={x + i * pw + 1.6} y1={y} x2={x + i * pw + 1.6} y2={y + h} stroke="#d9b583" strokeOpacity="0.22" strokeWidth="1" /> : null}
        </g>
      ))}
    </g>
  );
}

/** Forged iron nail head. */
export function Nail({ cx, cy, r = 2.2 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx + 0.8} cy={cy + 1.1} r={r} fill="#120c07" opacity="0.5" />
      <circle cx={cx} cy={cy} r={r} fill="#2c2722" />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.35} r={r * 0.4} fill="#8a8378" opacity="0.8" />
    </g>
  );
}
