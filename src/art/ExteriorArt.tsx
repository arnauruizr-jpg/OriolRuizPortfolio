/**
 * Exterior of the masia — layered illustration (viewBox 1600×1000), baked to WebP by scripts/bake-art.mjs.
 * The door leaves are separate images so the HTML door can open in 3D.
 * Door: arch centre x=800, springing line y=620, radius 100, threshold y=800.
 */
import type { ReactElement } from 'react';
import { DressedBlock, MaterialDefs, Masonry, Nail, TileRoof, WoodPlanks } from './materials';
import { rng } from './util';

export const VB = '0 0 1600 1000';
export const DOOR = { cx: 800, springY: 620, r: 100, bottom: 800 };

const svg = (children: ReactElement, extra?: string) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox={VB} {...(extra ? { 'data-x': extra } : {})}>
    <MaterialDefs />
    {children}
  </svg>
);

/* ------------------------------------------------------------------ sky */
export function SkyArt() {
  return svg(
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fa1bd" />
          <stop offset="0.38" stopColor="#b7c8cf" />
          <stop offset="0.62" stopColor="#efdcb6" />
          <stop offset="0.8" stopColor="#f6d9a2" />
        </linearGradient>
        <radialGradient id="sun" cx="0.16" cy="0.5" r="0.55">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="1" />
          <stop offset="0.16" stopColor="#fff0c6" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#f9d994" stopOpacity="0.28" />
          <stop offset="1" stopColor="#f9d994" stopOpacity="0" />
        </radialGradient>
        <filter id="cloudA" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.011" numOctaves="6" seed="14" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.96  0 0 0 0 0.9  0 0 0 3.2 -1.35" />
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id="cloudB" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.03" numOctaves="5" seed="31" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.98  0 0 0 0 0.86  0 0 0 0 0.7  0 0 0 3 -1.5" />
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <mask id="cloud-fade">
          <linearGradient id="cf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="0.8" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <rect width="1600" height="640" fill="url(#cf)" />
        </mask>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)" />
      <rect width="1600" height="1000" fill="url(#sun)" />
      <g mask="url(#cloud-fade)">
        <rect x="0" y="0" width="1600" height="640" filter="url(#cloudA)" />
        <rect x="0" y="0" width="1600" height="640" filter="url(#cloudB)" opacity="0.55" />
      </g>
      {/* distant birds */}
      <g stroke="#3b3a36" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.55">
        <path d="M1220 170 q7 -7 14 0 q7 -7 14 0" />
        <path d="M1262 150 q5 -5 10 0 q5 -5 10 0" />
        <path d="M1185 140 q4 -4 8 0 q4 -4 8 0" />
      </g>
      <rect width="1600" height="1000" filter="url(#f-grain)" />
    </g>,
  );
}

/* ---------------------------------------------------------------- hills */
function Cypress({ x, y, h, w, seed }: { x: number; y: number; h: number; w: number; seed: number }) {
  const r = rng(seed);
  const blobs = Array.from({ length: 14 }, (_, i) => {
    const t = i / 13;
    const bw = w * (0.35 + Math.sin(Math.PI * Math.pow(t, 0.75)) * 0.65);
    return <ellipse key={i} cx={x + (r() - 0.5) * w * 0.18} cy={y - h * (1 - t) + 4} rx={bw * 0.5} ry={h / 9} fill={['#34402a', '#3c4a2e', '#2e3a25', '#44532f'][Math.floor(r() * 4)]} />;
  });
  return (
    <g filter="url(#f-leaf)">
      <ellipse cx={x + w * 0.5} cy={y + 2} rx={w * 0.9} ry={4} fill="#2a2a1c" opacity="0.35" />
      {blobs}
      <path d={`M${x - w * 0.18} ${y - h * 0.8} Q ${x} ${y - h} ${x + w * 0.12} ${y - h * 0.7}`} stroke="#6b7a45" strokeWidth="3" fill="none" opacity="0.5" />
    </g>
  );
}

function FieldRows({ clip, y0, y1, seed, tones }: { clip: string; y0: number; y1: number; seed: number; tones: string[] }) {
  const r = rng(seed);
  const lines: ReactElement[] = [];
  for (let i = 0; i < 46; i++) {
    const y = y0 + (y1 - y0) * (i / 46);
    lines.push(<path key={i} d={`M0 ${y + r() * 3} C 400 ${y - 8 + r() * 14} 900 ${y + 8 + r() * 10} 1600 ${y - 4 + r() * 8}`} stroke={tones[i % tones.length]} strokeWidth={1.2 + (i / 46) * 3} fill="none" opacity="0.85" />);
  }
  return <g clipPath={`url(#${clip})`}>{lines}</g>;
}

export function HillsArt() {
  const r = rng(5);
  return svg(
    <g>
      <defs>
        <clipPath id="h1"><path d="M0 560 C 160 520 280 548 400 520 S 640 478 800 508 S 1080 548 1220 512 S 1480 486 1600 520 V780 H0Z" /></clipPath>
        <clipPath id="h2"><path d="M0 610 C 200 572 340 598 520 584 S 880 560 1060 590 S 1400 604 1600 576 V780 H0Z" /></clipPath>
        <clipPath id="h3"><path d="M0 668 C 240 636 440 660 700 648 S 1180 630 1400 654 S 1560 650 1600 644 V800 H0Z" /></clipPath>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d8c0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#d9d8c0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* far ridge (blue-grey, hazy) */}
      <path d="M0 520 C 140 470 260 500 380 470 S 600 420 780 456 S 1060 500 1240 452 S 1500 430 1600 470 V700 H0Z" fill="#9fb0b0" />
      <path d="M0 520 C 140 470 260 500 380 470 S 600 420 780 456 S 1060 500 1240 452 S 1500 430 1600 470 V700 H0Z" fill="url(#haze)" opacity="0.5" />
      {/* hill 1: olive groves and fields */}
      <path d="M0 560 C 160 520 280 548 400 520 S 640 478 800 508 S 1080 548 1220 512 S 1480 486 1600 520 V780 H0Z" fill="#a9a67a" />
      <FieldRows clip="h1" y0={500} y1={700} seed={3} tones={['#9a9a68', '#b0a86f', '#8b9060', '#c0b27a']} />
      <path d="M0 560 C 160 520 280 548 400 520 S 640 478 800 508 S 1080 548 1220 512 S 1480 486 1600 520 V780 H0Z" fill="url(#haze)" opacity="0.55" />
      {/* distant farmhouse and trees */}
      <g transform="translate(1180 506)">
        <rect x="0" y="0" width="38" height="20" fill="#cdbd9d" /><path d="M-3 0 L19 -12 L41 0Z" fill="#a8603f" />
        <rect x="8" y="9" width="6" height="11" fill="#6f5038" />
      </g>
      {Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={30 + i * 62 + r() * 30} cy={548 + r() * 30 + Math.sin(i) * 12} rx={11 + r() * 8} ry={7 + r() * 5} fill="#6f7a50" opacity="0.8" />)}
      {/* hill 2: vineyard rows */}
      <path d="M0 610 C 200 572 340 598 520 584 S 880 560 1060 590 S 1400 604 1600 576 V780 H0Z" fill="#a9a374" />
      <FieldRows clip="h2" y0={570} y1={720} seed={9} tones={['#7b8a4e', '#919a58', '#6d7c45', '#a39f62']} />
      {Array.from({ length: 10 }, (_, i) => <Cypress key={i} x={90 + i * 160 + r() * 50} y={628 + r() * 14} h={46 + r() * 26} w={12 + r() * 4} seed={i + 40} />)}
      {/* hill 3: meadow and olive trees */}
      <path d="M0 668 C 240 636 440 660 700 648 S 1180 630 1400 654 S 1560 650 1600 644 V800 H0Z" fill="#b2a878" />
      <FieldRows clip="h3" y0={640} y1={760} seed={19} tones={['#a9a266', '#bcb078', '#98995f', '#c8b97f']} />
      {[160, 300, 520, 1040, 1230, 1400, 1520].map((x, i) => (
        <g key={x} filter="url(#f-leaf)">
          <rect x={x - 1.5} y={672 + (i % 3) * 8} width="3" height="14" fill="#5a4a38" />
          {Array.from({ length: 9 }, (_, j) => <ellipse key={j} cx={x + (r() - 0.5) * 34} cy={668 + (i % 3) * 8 + (r() - 0.5) * 12} rx={9 + r() * 7} ry={5 + r() * 4} fill={['#7f8763', '#8d9470', '#737b5b', '#a3a885'][j % 4]} />)}
        </g>
      ))}
    </g>,
  );
}

/* ---------------------------------------------------------------- house */
function Window({ x, y, w, h, seed, open = true, bars = false, shutter = '#55633f' }: { x: number; y: number; w: number; h: number; seed: number; open?: boolean; bars?: boolean; shutter?: string }) {
  const sw = w * 0.46;
  const louvers = (sx: number) => {
    const r = rng(seed + sx);
    return Array.from({ length: Math.floor((h - 8) / 6.5) }, (_, i) => (
      <g key={i}>
        <rect x={sx + 3} y={y + 5 + i * 6.5} width={sw - 6} height="3.4" fill="#1e140c" opacity="0.45" />
        <rect x={sx + 3} y={y + 4 + i * 6.5} width={sw - 6} height="1.2" fill="#e8dcb8" opacity={0.15 + r() * 0.2} />
      </g>
    ));
  };
  const Shutter = ({ sx }: { sx: number }) => (
    <g>
      <g filter="url(#f-wood)"><rect x={sx} y={y - 2} width={sw} height={h + 4} fill={shutter} /></g>
      <rect x={sx} y={y - 2} width={sw} height={h + 4} fill="url(#g-wood-shade)" />
      <rect x={sx} y={y - 2} width={sw} height="5" fill="#2a1d12" opacity="0.7" />
      <rect x={sx} y={y + h - 3} width={sw} height="5" fill="#2a1d12" opacity="0.7" />
      {louvers(sx)}
      <rect x={sx} y={y - 2} width={sw} height={h + 4} fill="none" stroke="#1c120a" strokeWidth="1.2" />
      <path d={`M${sx + 3} ${y + h * 0.3} h${sw - 6}`} stroke="#c9a46a" strokeOpacity="0.0" />
    </g>
  );
  return (
    <g>
      {/* dressed surround */}
      <rect x={x - 11} y={y - 11} width={w + 22} height={h + 22} fill="#2a2016" opacity="0.35" filter="url(#f-blur4)" />
      {Array.from({ length: Math.ceil((h + 20) / 21) }, (_, i) => (
        <g key={i}>
          <DressedBlock x={x - 11} y={y - 10 + i * 21} w={i % 2 ? 15 : 19} h={20} seed={seed + i} />
          <DressedBlock x={x + w + 11 - (i % 2 ? 15 : 19)} y={y - 10 + i * 21} w={i % 2 ? 15 : 19} h={20} seed={seed + 40 + i} />
        </g>
      ))}
      <DressedBlock x={x - 11} y={y - 14} w={w + 22} h={14} seed={seed + 80} />
      {/* sill with drip */}
      <rect x={x - 15} y={y + h} width={w + 30} height="11" rx="2" fill="#7a6a52" />
      <rect x={x - 14} y={y + h} width={w + 28} height="9" rx="2" fill="#d6c8aa" />
      <rect x={x - 14} y={y + h} width={w + 28} height="9" rx="2" fill="url(#g-stone-shade)" />
      <rect x={x - 12} y={y + h + 9} width={w + 24} height="14" fill="url(#g-down-shadow)" opacity="0.7" />
      {/* opening, glass and reflection */}
      <rect x={x} y={y} width={w} height={h} fill="#1b1814" />
      <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="#38454c" />
      <path d={`M${x + 3} ${y + 3} h${w * 0.55} L${x + 3} ${y + h * 0.6}Z`} fill="#b9ccd1" opacity="0.35" />
      <path d={`M${x + w * 0.62} ${y + 3} h${w * 0.18} L${x + 3} ${y + h * 0.95} v-${h * 0.18}Z`} fill="#dbe6e6" opacity="0.18" />
      <g stroke="#2e2318" strokeWidth="3.4">
        <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} />
        <line x1={x} y1={y + h * 0.42} x2={x + w} y2={y + h * 0.42} />
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#1c140d" strokeWidth="3" />
      {bars ? (
        <g stroke="#1d1b18" strokeWidth="3">
          {[0.2, 0.4, 0.6, 0.8].map((f) => <line key={f} x1={x + w * f} y1={y - 1} x2={x + w * f} y2={y + h + 1} />)}
          <line x1={x} y1={y + h * 0.5} x2={x + w} y2={y + h * 0.5} />
        </g>
      ) : null}
      {open ? (<><Shutter sx={x - 11 - sw - 2} /><Shutter sx={x + w + 11 + 2} /></>) : null}
    </g>
  );
}

function Lantern({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 18} rx="90" ry="90" fill="url(#g-glow)" opacity="0.7" />
      <path d={`M${x - 36} ${y - 26} h22 q10 0 12 10`} stroke="#201c18" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d={`M${x - 14} ${y - 20} q8 -10 14 -2`} stroke="#201c18" strokeWidth="2.2" fill="none" />
      <path d={`M${x - 10} ${y - 10} h20 l-3 6 h-14z`} fill="#201c18" />
      <path d={`M${x - 8} ${y - 4} h16 l-1 34 h-14z`} fill="#ffe3a0" />
      <path d={`M${x - 8} ${y - 4} h16 l-1 34 h-14z`} fill="none" stroke="#201c18" strokeWidth="2.2" />
      <line x1={x} y1={y - 4} x2={x} y2={y + 30} stroke="#201c18" strokeWidth="1.2" />
      <path d={`M${x - 10} ${y + 30} h20 l-3 6 h-14z`} fill="#201c18" />
      <ellipse cx={x} cy={y + 14} rx="3.5" ry="8" fill="#fff8e0" />
    </g>
  );
}

function Ivy({ x, y, w, h, seed }: { x: number; y: number; w: number; h: number; seed: number }) {
  const r = rng(seed);
  const leaves = Array.from({ length: 150 }, () => {
    const t = r();
    const lx = x + (r() - 0.5) * w * (1 - t * 0.5) + w / 2;
    const ly = y + t * h + (r() - 0.5) * 24;
    const a = r() * 360;
    const s = 6 + r() * 7;
    return (
      <path key={Math.random()} transform={`translate(${lx} ${ly}) rotate(${a})`} d={`M0 0 C ${s * 0.6} ${-s * 0.5} ${s} ${s * 0.3} 0 ${s * 1.1} C ${-s} ${s * 0.3} ${-s * 0.6} ${-s * 0.5} 0 0Z`}
        fill={['#3f5a34', '#4f6a3b', '#2f4a2a', '#62803f', '#506b34'][Math.floor(r() * 5)]} />
    );
  });
  return (
    <g>
      <g filter="url(#f-blur4)" opacity="0.4" transform="translate(5 6)">{leaves}</g>
      <g>{leaves}</g>
    </g>
  );
}

function Rake({ pts }: { pts: [number, number][] }) {
  // tile edge of a gable roof, seen from the front: a thick band with tile ends
  const [a, b, c] = pts;
  const t = 20;
  const band = `M${a[0] - 8} ${a[1] + 14} L${b[0]} ${b[1] - 18} L${c[0] + 8} ${c[1] + 14} L${c[0] + 8 - 0} ${c[1] + 14 + t * 0.9} L${b[0]} ${b[1] - 18 + t * 1.1} L${a[0] - 8} ${a[1] + 14 + t * 0.9}Z`;
  const ends: ReactElement[] = [];
  const seg = (p: [number, number], q: [number, number], n: number) => {
    for (let i = 0; i < n; i++) {
      const f = (i + 0.5) / n;
      const px = p[0] + (q[0] - p[0]) * f, py = p[1] + (q[1] - p[1]) * f;
      ends.push(<ellipse key={ends.length} cx={px} cy={py + 11} rx="6.2" ry="5" fill={i % 2 ? '#b0613c' : '#a35734'} stroke="#5d2f1c" strokeWidth="1" />);
    }
  };
  seg([a[0] - 8, a[1] + 14], [b[0], b[1] - 18], 21);
  seg([b[0], b[1] - 18], [c[0] + 8, c[1] + 14], 21);
  return (
    <g>
      <path d={band} fill="#8d4a2d" filter="url(#f-clay)" />
      <g filter="url(#f-clay)">{ends}</g>
      <path d={band} fill="url(#g-wood-shade)" opacity="0.5" />
    </g>
  );
}

export function HouseArt() {
  const MAIN: [number, number][] = [[560, 432], [800, 232], [1040, 432]];
  const facadePath = 'M340 800 V506 H560 V432 L800 232 L1040 432 V506 H1260 V800 Z';
  const r = rng(77);
  return svg(
    <g>
      <defs>
        <clipPath id="facade"><path d={facadePath} /></clipPath>
        <linearGradient id="sunlight" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" stopColor="#fff0c0" stopOpacity="0.34" />
          <stop offset="0.45" stopColor="#ffe2a0" stopOpacity="0.06" />
          <stop offset="1" stopColor="#4a3f6a" stopOpacity="0.30" />
        </linearGradient>
        <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9a05f" />
          <stop offset="0.35" stopColor="#bbab6c" />
          <stop offset="1" stopColor="#9c8c58" />
        </linearGradient>
        <clipPath id="wing-l"><rect x="340" y="506" width="220" height="294" /></clipPath>
      </defs>

      {/* meadow and farmyard ground */}
      <rect x="0" y="700" width="1600" height="300" fill="url(#meadow)" />
      <g stroke="#7e7440" opacity="0.55">
        {Array.from({ length: 420 }, (_, i) => {
          const y = 705 + Math.pow(r(), 0.8) * 295;
          const x = r() * 1600;
          const l = 4 + (y - 700) * 0.06;
          return <line key={i} x1={x} y1={y} x2={x + (r() - 0.5) * 5} y2={y - l} strokeWidth={0.8 + (y - 700) / 220} stroke={['#8a8548', '#7a7a3e', '#b3a465', '#6f7a3c'][i % 4]} />;
        })}
      </g>
      {/* packed-earth yard in front of the house */}
      <g filter="url(#f-blur10)"><path d="M290 806 H1310 L1500 1000 H100Z" fill="#c9b78e" opacity="0.9" /></g>

      {/* chimney behind the right wing */}
      <g>
        <rect x="1130" y="372" width="44" height="76" fill="#b9a584" />
        <rect x="1124" y="364" width="56" height="12" fill="#d3c5a7" stroke="#7a6a52" />
        <rect x="1130" y="372" width="44" height="76" fill="url(#g-stone-shade)" />
      </g>

      {/* walls */}
      <g clipPath="url(#facade)">
        <Masonry x={330} y={225} w={940} h={590} opts={{ seed: 12, course: 25, length: 52 }} />
        {/* lime wash remnants on the gable */}
        <g opacity="0.78" filter="url(#f-plaster)">
          <path d="M590 430 L800 262 L1010 430 V560 C 990 570 960 548 930 560 C 900 574 880 540 850 552 L750 552 C 720 540 700 574 670 560 C 640 546 610 572 590 560Z" fill="#e6dcc4" />
        </g>
        <path d="M590 430 L800 262 L1010 430 V440 L800 280 L590 440Z" fill="#cfc2a4" opacity="0.5" />
        {/* wing quoins */}
        {Array.from({ length: 10 }, (_, i) => {
          const w = i % 2 ? 26 : 42;
          return (
            <g key={i}>
              <DressedBlock x={340} y={512 + i * 29} w={w} h={27} seed={100 + i} />
              <DressedBlock x={1260 - w} y={512 + i * 29} w={w} h={27} seed={200 + i} />
            </g>
          );
        })}
        {Array.from({ length: 10 }, (_, i) => {
          const w = i % 2 ? 24 : 38;
          return (
            <g key={i}>
              <DressedBlock x={560} y={440 + i * 36} w={w} h={34} seed={300 + i} />
              <DressedBlock x={1040 - w} y={440 + i * 36} w={w} h={34} seed={400 + i} />
            </g>
          );
        })}
      </g>

      {/* wing roofs: tile courses sloping toward the viewer */}
      <g>
        <rect x="326" y="500" width="262" height="30" fill="#2a1d12" opacity="0.5" filter="url(#f-blur10)" />
        <TileRoof x0={338} x1={560} yTop={440} yBottom={506} seed={4} courses={7} slopeLeft={-12} slopeRight={0} />
        <path d="M326 506 H562 V516 H326Z" fill="#7d3f25" />
        {Array.from({ length: 17 }, (_, i) => <ellipse key={i} cx={332 + i * 14} cy={514} rx="6.8" ry="5" fill={i % 2 ? '#b0613c' : '#a35734'} stroke="#5d2f1c" strokeWidth="1" />)}
        <rect x="326" y="516" width="240" height="26" fill="url(#g-down-shadow)" />
        <rect x="1250" y="500" width="22" height="30" fill="#2a1d12" opacity="0.5" filter="url(#f-blur10)" />
        <TileRoof x0={1040} x1={1262} yTop={440} yBottom={506} seed={6} courses={7} slopeLeft={0} slopeRight={12} />
        <path d="M1038 506 H1274 V516 H1038Z" fill="#7d3f25" />
        {Array.from({ length: 17 }, (_, i) => <ellipse key={i} cx={1044 + i * 14} cy={514} rx="6.8" ry="5" fill={i % 2 ? '#b0613c' : '#a35734'} stroke="#5d2f1c" strokeWidth="1" />)}
        <rect x="1038" y="516" width="240" height="26" fill="url(#g-down-shadow)" />
      </g>

      {/* gable rake + shadow it throws */}
      <g>
        <path d="M548 462 L800 252 L1052 462 L1052 500 L800 292 L548 500Z" fill="#2a1d12" opacity="0.4" filter="url(#f-blur10)" />
        <Rake pts={MAIN} />
        <path d="M566 450 L800 258 L1034 450" fill="none" stroke="#2a1d12" strokeWidth="3" opacity="0.5" />
      </g>

      {/* attic oculus with louvres */}
      <g>
        <circle cx="800" cy="326" r="31" fill="#d6c8aa" stroke="#7a6a52" strokeWidth="2" />
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <rect key={i} x={800 + Math.cos(a) * 25 - 3.5} y={326 + Math.sin(a) * 25 - 3.5} width="7" height="7" fill="#e0d4ba" stroke="#7a6a52" strokeWidth="0.8" />;
        })}
        <circle cx="800" cy="326" r="21" fill="#171310" />
        <g stroke="#6a4c35" strokeWidth="3.4">{[-12, -4, 4, 12].map((d) => <line key={d} x1={781} y1={326 + d} x2={819} y2={326 + d} />)}</g>
      </g>

      {/* sundial */}
      <g transform="translate(912 372)">
        <rect x="-30" y="-30" width="60" height="60" fill="#e9dec7" stroke="#8f7b5c" strokeWidth="2" />
        <rect x="-30" y="-30" width="60" height="60" fill="url(#g-stone-shade)" opacity="0.6" />
        <rect x="-26" y="-26" width="52" height="52" fill="none" stroke="#b07a4a" strokeWidth="1" />
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI * ((i + 1) / 12);
          return <line key={i} x1="0" y1="-14" x2={-Math.cos(a) * 24} y2={-14 + Math.sin(a) * 36} stroke="#7a5a3a" strokeWidth="0.9" />;
        })}
        <path d="M0 -14 L7 14" stroke="#2c241c" strokeWidth="2.6" />
        <path d="M0 -14 L10 14 L5 14Z" fill="#2c241c" opacity="0.18" />
        <circle cx="0" cy="-14" r="2.6" fill="#2c241c" />
      </g>

      {/* windows */}
      <Window x={604} y={468} w={52} h={86} seed={11} />
      <Window x={944} y={468} w={52} h={86} seed={21} />
      <Window x={380} y={596} w={46} h={72} seed={31} />
      <Window x={474} y={596} w={46} h={72} seed={41} />
      <Window x={1080} y={596} w={46} h={72} seed={51} />
      <Window x={1174} y={596} w={46} h={72} seed={61} />
      <Window x={606} y={650} w={46} h={52} seed={71} open={false} bars />
      <Window x={948} y={650} w={46} h={52} seed={81} open={false} bars />

      {/* portal: voussoir arch, jambs, steps */}
      <g>
        <ellipse cx="800" cy="632" rx="190" ry="210" fill="#201710" opacity="0.4" filter="url(#f-blur24)" />
        {(() => {
          const { cx, springY, r: rr } = DOOR;
          const n = 19, outer = rr + 56;
          const parts: ReactElement[] = [];
          const P = (a: number, rad: number) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(springY - Math.sin(a) * rad).toFixed(1)}`;
          for (let i = 0; i < n; i++) {
            const a0 = Math.PI - (i / n) * Math.PI, a1 = Math.PI - ((i + 1) / n) * Math.PI, gap = 0.008;
            const key = i === Math.floor(n / 2);
            const o = key ? outer + 14 : outer - (i % 2) * 6;
            const d = `M${P(a0 - gap, rr)} L${P(a0 - gap, o)} L${P(a1 + gap, o)} L${P(a1 + gap, rr)}Z`;
            parts.push(
              <g key={i}>
                <path d={d} fill="#7a6a52" />
                <path d={d} fill={['#dccfb3', '#d3c5a7', '#e0d4ba', '#cbbd9e'][i % 4]} transform={`translate(0 0)`} stroke="#7a6a52" strokeWidth="1.4" />
                <path d={d} fill="url(#g-stone-shade)" />
              </g>,
            );
          }
          return <g filter="url(#f-stone)">{parts}</g>;
        })()}
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i}>
            <DressedBlock x={DOOR.cx - 100 - 30 + (i % 2) * 6} y={620 + i * 23} w={30 - (i % 2) * 6} h={22} seed={500 + i} />
            <DressedBlock x={DOOR.cx + 100} y={620 + i * 23} w={30 - (i % 2) * 6} h={22} seed={520 + i} />
          </g>
        ))}
        <path d="M790 800 h20" stroke="none" />
        {/* two worn stone steps */}
        <path d="M660 800 H940 L952 812 H648Z" fill="#cdbf9f" />
        <path d="M648 812 H952 L966 828 H634Z" fill="#bdae8d" />
        <path d="M660 800 H940" stroke="#f3ead2" strokeWidth="1.5" opacity="0.7" />
        <path d="M648 812 H952" stroke="#f3ead2" strokeWidth="1.2" opacity="0.5" />
        <rect x="634" y="828" width="332" height="10" fill="url(#g-down-shadow)" opacity="0.7" />
      </g>

      {/* lantern + climbing plants + pots */}
      <Lantern x={968} y={588} />
      <Ivy x={332} y={520} w={64} h={280} seed={5} />
      <Ivy x={1214} y={600} w={50} h={200} seed={9} />

      <g>
        {/* terracotta pots with geraniums at the door */}
        {[{ x: 650, c: '#c24a3a' }, { x: 952, c: '#d9697a' }].map(({ x, c }, i) => (
          <g key={x}>
            <ellipse cx={x + 22} cy="840" rx="30" ry="6" fill="#201710" opacity="0.45" filter="url(#f-blur4)" />
            <g filter="url(#f-clay)">
              <path d={`M${x} 786 h44 l-6 52 h-32z`} fill="#b3643e" />
              <rect x={x - 3} y="780" width="50" height="11" rx="2" fill="#bf7048" />
            </g>
            <path d={`M${x} 786 h44 l-6 52 h-32z`} fill="url(#g-wood-shade)" opacity="0.7" />
            <g filter="url(#f-leaf)">{Array.from({ length: 16 }, (_, j) => <ellipse key={j} cx={x + 22 + (j - 8) * 3.2} cy={768 - (j % 4) * 5} rx="11" ry="8" fill={['#4f6a3b', '#5e7b40', '#3f5a34'][j % 3]} />)}</g>
            {Array.from({ length: 9 }, (_, j) => <g key={j}><circle cx={x + 8 + (j % 5) * 7 + (i ? 0 : 1)} cy={756 - Math.floor(j / 5) * 9 - (j % 2) * 3} r="5" fill={c} /><circle cx={x + 8 + (j % 5) * 7} cy={754 - Math.floor(j / 5) * 9 - (j % 2) * 3} r="1.6" fill="#fff" opacity="0.5" /></g>)}
          </g>
        ))}
        {/* stone bench against the left wing */}
        <g>
          <ellipse cx="470" cy="812" rx="86" ry="8" fill="#201710" opacity="0.4" filter="url(#f-blur4)" />
          <DressedBlock x={396} y={758} w={150} h={16} seed={611} />
          <DressedBlock x={406} y={774} w={20} h={38} seed={612} />
          <DressedBlock x={516} y={774} w={20} h={38} seed={613} />
        </g>
        {/* oak barrel */}
        <g>
          <ellipse cx="1140" cy="812" rx="40" ry="8" fill="#201710" opacity="0.4" filter="url(#f-blur4)" />
          <g filter="url(#f-wood)"><path d="M1106 740 C 1096 764 1096 790 1106 812 H1174 C 1184 790 1184 764 1174 740Z" fill="#7b5a40" /></g>
          <path d="M1106 740 C 1096 764 1096 790 1106 812 H1174 C 1184 790 1184 764 1174 740Z" fill="url(#g-wood-shade)" />
          {[752, 776, 800].map((y) => <path key={y} d={`M${1101 - (y === 776 ? 4 : 0)} ${y} H${1179 + (y === 776 ? 4 : 0)}`} stroke="#201c18" strokeWidth="3.4" />)}
          <ellipse cx="1140" cy="740" rx="34" ry="7" fill="#8a6a4d" stroke="#201c18" strokeWidth="1.5" />
        </g>
      </g>

      {/* cast shadows of the eaves on the wall + wall base AO */}
      <rect x="340" y="790" width="920" height="24" fill="url(#g-up-shadow)" opacity="0.6" />
      {/* global sunlight (warm left, cool shade right) */}
      <path d={facadePath} fill="url(#sunlight)" />
      <rect width="1600" height="1000" filter="url(#f-grain)" opacity="0.7" />
    </g>,
  );
}

/* ---------------------------------------------------------- foreground */
export function ForegroundArt() {
  const r = rng(91);
  const olive = (x: number, y: number, s: number, seed: number) => {
    const q = rng(seed);
    const leaves = Array.from({ length: 150 }, () => ({
      cx: (q() - 0.5) * 360, cy: -210 - q() * 190 + Math.abs(q() - 0.5) * 80,
      rx: 14 + q() * 20, ry: 7 + q() * 9, rot: -30 + q() * 60,
      c: ['#7f8763', '#8d9470', '#6f7852', '#a3a885', '#5f6a46', '#b2b596', '#c0c4a6'][Math.floor(q() * 7)],
    }));
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx="20" cy="4" rx="160" ry="22" fill="#2a2a18" opacity="0.38" filter="url(#f-blur10)" />
        <g><path d="M-30 0 C -26 -70 -56 -104 -22 -164 C -8 -190 -48 -226 -34 -262 L -14 -258 C -18 -226 12 -198 4 -160 C 14 -196 44 -222 52 -264 L 68 -254 C 56 -214 30 -182 22 -150 C 12 -104 36 -58 30 0Z" fill="#7a6650" /></g>
        <path d="M-30 0 C -26 -70 -56 -104 -22 -164" stroke="#2c2218" strokeWidth="3" fill="none" opacity="0.55" />
        <path d="M-14 -20 C -10 -60 -26 -110 -8 -150" stroke="#2c2218" strokeWidth="2" fill="none" opacity="0.4" />
        <g filter="url(#f-leaf)">
          {leaves.map((l, i) => <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill={l.c} transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} opacity="0.95" />)}
        </g>
      </g>
    );
  };
  const lavender = (x: number, y: number, n: number, seed: number) => {
    const q = rng(seed);
    return (
      <g>
        {Array.from({ length: n }, (_, i) => {
          const px = x + (q() - 0.5) * 110, py = y - q() * 14, h = 34 + q() * 26, lean = (q() - 0.5) * 14;
          return (
            <g key={i}>
              <path d={`M${px} ${py} q ${lean * 0.4} ${-h * 0.5} ${lean} ${-h}`} stroke="#6f7a4c" strokeWidth="1.6" fill="none" />
              {Array.from({ length: 7 }, (_, j) => <ellipse key={j} cx={px + lean + (j % 2 ? 1.2 : -1.2)} cy={py - h + j * 3.4 - 6} rx="2.6" ry="3.4" fill={['#8e7ab5', '#7d69a8', '#a392c4'][j % 3]} />)}
            </g>
          );
        })}
        <g filter="url(#f-leaf)">{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={x + (q() - 0.5) * 100} cy={y - 8 - q() * 10} rx={18 + q() * 10} ry={8 + q() * 4} fill={['#72805a', '#808b62', '#667452'][i % 3]} />)}</g>
      </g>
    );
  };
  return svg(
    <g>
      {olive(210, 868, 1.12, 3)}
      {/* cypresses on the right */}
      <g transform="translate(0 0)">
        <Cypress x={1388} y={820} h={420} w={64} seed={71} />
        <Cypress x={1458} y={832} h={330} w={54} seed={73} />
      </g>
      {lavender(520, 924, 34, 2)}
      {lavender(1130, 936, 30, 4)}
      {lavender(300, 970, 30, 7)}
      {lavender(1470, 974, 28, 8)}
      {/* wild flowers and stones in the foreground */}
      {Array.from({ length: 36 }, (_, i) => {
        const x = r() * 1600, y = 930 + r() * 70;
        return <g key={i}><line x1={x} y1={y} x2={x + (r() - 0.5) * 6} y2={y - 22 - r() * 12} stroke="#6f7a4c" strokeWidth="1.4" /><circle cx={x} cy={y - 24} r={2.2 + r() * 1.6} fill={['#f2ede0', '#e8c552', '#d98aa0'][i % 3]} /></g>;
      })}
      {/* tall dry grass blades along the bottom */}
      <g strokeLinecap="round" filter="url(#f-blur4)" opacity="0.55">
        {Array.from({ length: 70 }, (_, i) => {
          const x = (i / 70) * 1600 + r() * 18;
          return <path key={i} d={`M${x} 1000 q ${(r() - 0.5) * 24} -40 ${(r() - 0.5) * 40} ${-60 - r() * 40}`} stroke={['#8a8548', '#6f7a3c', '#a89c5c'][i % 3]} strokeWidth={3 + r() * 3} fill="none" />;
        })}
      </g>
      <g strokeLinecap="round">
        {Array.from({ length: 120 }, (_, i) => {
          const x = (i / 120) * 1600 + r() * 14;
          return <path key={i} d={`M${x} 1000 q ${(r() - 0.5) * 12} -22 ${(r() - 0.5) * 26} ${-30 - r() * 34}`} stroke={['#8a8548', '#6f7a3c', '#a89c5c', '#5d6b34'][i % 4]} strokeWidth={1.4 + r() * 1.4} fill="none" />;
        })}
      </g>
    </g>,
  );
}

/* ----------------------------------------------------------------- door */
/** One leaf of the double door (100×280 units). `side` mirrors the ironwork. */
export function DoorLeafArt({ side }: { side: 'l' | 'r' }) {
  const W = 100, H = 280;
  const flip = side === 'r';
  const planks = 4;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`}>
      <MaterialDefs />
      <g transform={flip ? `translate(${W} 0) scale(-1 1)` : undefined}>
        <WoodPlanks x={0} y={0} w={W} h={H} planks={planks} base="#6a4a34" seed={side === 'l' ? 3 : 8} />
        {/* weathering: darker foot, sun-bleached top */}
        <rect x="0" y="0" width={W} height={H} fill="url(#g-down-shadow)" opacity="0.25" />
        <rect x="0" y={H - 60} width={W} height="60" fill="url(#g-up-shadow)" opacity="0.55" />
        {/* rails */}
        {[34, 150, 250].map((y) => (
          <g key={y}>
            <rect x="0" y={y} width={W} height="14" fill="#4f3826" />
            <rect x="0" y={y} width={W} height="14" fill="url(#g-wood-shade)" />
            <rect x="0" y={y} width={W} height="2" fill="#d9b583" opacity="0.25" />
            <rect x="0" y={y + 14} width={W} height="4" fill="#120c07" opacity="0.4" />
          </g>
        ))}
        {/* forged strap hinges */}
        {[41, 157, 257].map((y, i) => (
          <g key={y}>
            <path d={`M-2 ${y - 7} H${W * (i === 1 ? 0.78 : 0.66)} q 9 7 0 14 H-2Z`} fill="#25211d" />
            <path d={`M-2 ${y - 7} H${W * (i === 1 ? 0.78 : 0.66)}`} stroke="#8a8378" strokeWidth="0.9" opacity="0.55" />
            <circle cx="8" cy={y} r="6" fill="#1b1815" />
            <circle cx="8" cy={y} r="2.2" fill="#6e675d" />
            {[22, 40, 58].map((nx) => <Nail key={nx} cx={nx} cy={y} r={2.5} />)}
          </g>
        ))}
        {/* studs on the planks */}
        {Array.from({ length: 5 }, (_, row) => Array.from({ length: planks }, (_, c) => (row === 0 && c === 99) ? null : (
          <Nail key={`${row}-${c}`} cx={(c + 0.5) * (W / planks)} cy={70 + row * 18 + (c % 2) * 5} r={1.9} />
        )))}
        {Array.from({ length: 6 }, (_, row) => Array.from({ length: planks }, (_, c) => (
          <Nail key={`b${row}-${c}`} cx={(c + 0.5) * (W / planks)} cy={178 + row * 12 + (c % 2) * 4} r={1.9} />
        )))}
        {/* ring handle + escutcheon (on the meeting edge) */}
        <g>
          <path d={`M${W - 14} 148 h22 v22 h-22z`} fill="none" />
          <circle cx={W - 14} cy="150" r="10" fill="#1d1a17" />
          <circle cx={W - 14} cy="150" r="3.4" fill="#6e675d" />
          <circle cx={W - 14} cy="164" r="12" fill="none" stroke="#1d1a17" strokeWidth="3.6" />
          <circle cx={W - 14} cy="164" r="12" fill="none" stroke="#7e776c" strokeWidth="0.8" strokeDasharray="2 14" />
        </g>
        {/* central meeting stile */}
        <rect x={W - 3} y="0" width="3" height={H} fill="#120c07" opacity="0.7" />
        {/* edge shading */}
        <rect x="0" y="0" width={W} height={H} fill="url(#g-wood-shade)" opacity="0.35" />
        <rect x="0" y="0" width="3" height={H} fill="#120c07" opacity="0.45" />
      </g>
    </svg>
  );
}

/** Warm hallway glimpsed through the open door (200×280 units). */
export function DoorInteriorArt() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280">
      <MaterialDefs />
      <defs>
        <radialGradient id="int-light" cx="0.5" cy="0.42" r="0.75">
          <stop offset="0" stopColor="#fff2d0" />
          <stop offset="0.5" stopColor="#efce96" />
          <stop offset="1" stopColor="#8d6b4a" />
        </radialGradient>
        <linearGradient id="int-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c47e57" /><stop offset="1" stopColor="#8f5538" />
        </linearGradient>
      </defs>
      <rect width="200" height="280" fill="url(#int-light)" />
      {/* beams */}
      <rect x="0" y="40" width="200" height="14" fill="#5a4230" />
      <rect x="0" y="92" width="200" height="9" fill="#5a4230" opacity="0.8" />
      {/* far arch to the office with lamplight */}
      <path d="M72 210 V150 A28 28 0 0 1 128 150 V210Z" fill="#d9a35f" />
      <path d="M72 210 V150 A28 28 0 0 1 128 150 V210Z" fill="url(#g-glow)" />
      <path d="M64 210 V150 A36 36 0 0 1 136 150 V210 H128 V150 A28 28 0 0 0 72 150 V210Z" fill="#cdbd9d" />
      {/* floor */}
      <path d="M0 205 H200 V280 H0Z" fill="url(#int-floor)" />
      <g stroke="#7a4630" strokeWidth="1.2" opacity="0.8">
        {[218, 236, 258].map((y) => <line key={y} x1="0" y1={y} x2="200" y2={y} />)}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1={30 * i + 8} y1="205" x2={(i - 3) * 60 + 100} y2="280" />)}
      </g>
      {/* side walls in shadow */}
      <path d="M0 0 H34 L60 205 H0Z" fill="#6d5a45" opacity="0.65" />
      <path d="M200 0 H166 L140 205 H200Z" fill="#6d5a45" opacity="0.65" />
      <rect width="200" height="280" fill="url(#g-up-shadow)" opacity="0.25" />
    </svg>
  );
}
