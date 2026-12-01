/**
 * Illustrated scenes redrawn after the reference photographs (viewBox 1600×1000).
 * Positions of doors, windows and objects match src/art/hotspots.ts. Baked to WebP by scripts/bake-art.mjs.
 */
import type { ReactElement, ReactNode } from 'react';
import { DressedBlock, MaterialDefs, Masonry, Nail, TileRoof, WoodPlanks } from './materials';
import { rng } from './util';

export const GOLD = ['#dcc08a', '#d2b078', '#e6cf9e', '#c9a468', '#e0c796', '#bf9a60', '#ead8ae', '#cfb27c', '#d6b87f', '#c5a36b'];

export const Svg = ({ children }: { children: ReactNode }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000">
    <MaterialDefs />
    <defs>
      <radialGradient id="vig" cx="0.5" cy="0.5" r="0.78">
        <stop offset="0.6" stopColor="#2a1706" stopOpacity="0" /><stop offset="1" stopColor="#2a1706" stopOpacity="0.45" />
      </radialGradient>
      <linearGradient id="warm" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0" stopColor="#ffd890" stopOpacity="0.30" /><stop offset="0.6" stopColor="#ffd890" stopOpacity="0.05" /><stop offset="1" stopColor="#6b4a8a" stopOpacity="0.10" />
      </linearGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff0c0" stopOpacity="0.65" /><stop offset="1" stopColor="#fff0c0" stopOpacity="0" />
      </linearGradient>
    </defs>
    {children}
  </svg>
);

/* ---------- shared bits ---------- */
export function Leafy({ cx, cy, rx, ry, n, seed, tones, size = [12, 22] }: { cx: number; cy: number; rx: number; ry: number; n: number; seed: number; tones: string[]; size?: [number, number] }) {
  const q = rng(seed);
  return (
    <g filter="url(#f-leaf)">
      {Array.from({ length: n }, (_, i) => {
        const a = q() * Math.PI * 2, d = Math.sqrt(q());
        const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
        const w = size[0] + q() * (size[1] - size[0]);
        return <ellipse key={i} cx={x} cy={y} rx={w} ry={w * 0.42} transform={`rotate(${-40 + q() * 80} ${x} ${y})`} fill={tones[Math.floor(q() * tones.length)]} />;
      })}
    </g>
  );
}

const OLIVE = ['#8d9a6c', '#a3ae82', '#77865a', '#b6bf98', '#667550', '#c4ccaa', '#5b6a45'];

function Shutter({ x, y, w, h, tone = '#7b5233' }: { x: number; y: number; w: number; h: number; tone?: string }) {
  return (
    <g>
      <rect x={x + 3} y={y + 4} width={w} height={h} fill="#2a1a0c" opacity="0.4" filter="url(#f-blur4)" />
      <g filter="url(#f-wood)"><rect x={x} y={y} width={w} height={h} fill={tone} /></g>
      <rect x={x} y={y} width={w} height={h} fill="url(#g-wood-shade)" />
      {[0.33, 0.66].map((f) => <rect key={f} x={x} y={y + h * f - 3} width={w} height="6" fill="#4a2f1a" opacity="0.8" />)}
      {[0.2, 0.5, 0.8].map((f) => <line key={f} x1={x + w * f} y1={y + 2} x2={x + w * f} y2={y + h - 2} stroke="#2a1a0c" strokeWidth="1.4" opacity="0.55" />)}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#2a1a0c" strokeWidth="1.6" />
      <rect x={x + 1} y={y + 1} width={w - 2} height="2" fill="#e6c08a" opacity="0.35" />
    </g>
  );
}

function Frame({ x, y, w, h, shutters = true, glassTop = '#6b8aa0', glassBot = '#2e3d36', seed }: { x: number; y: number; w: number; h: number; shutters?: boolean; glassTop?: string; glassBot?: string; seed: number }) {
  const sw = w * 0.9;
  return (
    <g>
      <rect x={x - 12} y={y - 10} width={w + 24} height={h + 30} fill="#3a2410" opacity="0.4" filter="url(#f-blur10)" />
      {shutters ? <><Shutter x={x - sw - 10} y={y - 4} w={sw} h={h + 10} /><Shutter x={x + w + 10} y={y - 4} w={sw} h={h + 10} /></> : null}
      <DressedBlock x={x - 14} y={y - 20} w={w + 28} h={18} seed={seed} />
      <rect x={x - 20} y={y + h} width={w + 40} height="12" rx="2" fill="#d7bf8f" stroke="#8f7248" />
      <rect x={x - 20} y={y + h} width={w + 40} height="12" rx="2" fill="url(#g-stone-shade)" />
      <rect x={x - 14} y={y + h + 12} width={w + 28} height="14" fill="url(#g-down-shadow)" opacity="0.5" />
      <defs>
        <linearGradient id={`gl${seed}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={glassTop} /><stop offset="1" stopColor={glassBot} /></linearGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#gl${seed})`} />
      <path d={`M${x} ${y} h${w * 0.55} L${x} ${y + h * 0.6}Z`} fill="#fff" opacity="0.2" />
      <g stroke="#4a2f1a" strokeWidth="5" fill="none"><rect x={x} y={y} width={w} height={h} /><line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} /><line x1={x} y1={y + h * 0.4} x2={x + w} y2={y + h * 0.4} /></g>
    </g>
  );
}

function Lantern({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 6} y={y - 40} width="12" height="50" fill="#1b1815" opacity="0.0" />
      <path d={`M${x} ${y - 30} v14 M${x} ${y - 16} h-18`} stroke="#1e1b17" strokeWidth="3" fill="none" />
      <path d={`M${x - 11} ${y - 14} h22 l-3 6 h-16z`} fill="#1e1b17" />
      <path d={`M${x - 9} ${y - 8} h18 l-2 28 h-14z`} fill="#e9d6a6" stroke="#1e1b17" strokeWidth="2.2" />
      <path d={`M${x - 9} ${y - 8} h8 l-1 28 h-6z`} fill="#fff7dc" opacity="0.7" />
      <path d={`M${x - 11} ${y + 20} h22 l-3 5 h-16z`} fill="#1e1b17" />
    </g>
  );
}

/* ====================================================================== EXTERIOR */
export function ExteriorScene() {
  const r = rng(5);
  const wall = 'M67 828 V232 L353 182 L800 52 L1448 232 V828Z';
  return (
    <Svg>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e93d8" /><stop offset="0.55" stopColor="#8db5e6" /><stop offset="1" stopColor="#cfe0f0" /></linearGradient>
        <filter id="cl" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.016" numOctaves="6" seed="9" /><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.97  0 0 0 0 0.92  0 0 0 3.4 -1.75" /><feGaussianBlur stdDeviation="1.6" /></filter>
        <clipPath id="wallc"><path d={wall} /></clipPath>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8aa04c" /><stop offset="1" stopColor="#6d8a3a" /></linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)" />
      <rect width="1600" height="700" filter="url(#cl)" opacity="0.9" />
      {/* hills right + forest */}
      <path d="M1380 700 C 1440 600 1500 560 1600 540 V760 H1380Z" fill="#4f6b3d" />
      <Leafy cx={1520} cy={620} rx={110} ry={70} n={120} seed={3} tones={['#42602f', '#56753a', '#3a5428', '#6a8845']} size={[8, 14]} />
      <Leafy cx={60} cy={640} rx={80} ry={50} n={40} seed={4} tones={['#6f8a4a', '#86a05a']} />

      {/* ground */}
      <rect y="760" width="1600" height="240" fill="url(#grass)" />
      <g>{Array.from({ length: 500 }, (_, i) => { const y = 770 + Math.pow(r(), 0.7) * 230, x = r() * 1600; return <line key={i} x1={x} y1={y} x2={x + (r() - 0.5) * 6} y2={y - 6 - (y - 760) * 0.05} stroke={['#9db55a', '#b0c262', '#78953f', '#c6cf78'][i % 4]} strokeWidth={0.9 + (y - 760) / 200} />; })}</g>

      {/* house */}
      <g>
        <path d={wall} fill="#8a6a40" />
        <g clipPath="url(#wallc)">
          <Masonry x={50} y={40} w={1420} h={800} opts={{ seed: 31, course: 24, length: 46, palette: GOLD, weathered: 0.14, mortar: '#a88c5c', lift: 0.28 }} />
          <path d={wall} fill="url(#warm)" />
          {/* stained patches */}
          {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={200 + r() * 1200} cy={250 + r() * 500} rx={80 + r() * 140} ry={40 + r() * 70} fill={i % 2 ? '#a77a40' : '#f1dcaa'} opacity="0.18" filter="url(#f-blur24)" />)}
          {/* quoins */}
          {Array.from({ length: 11 }, (_, i) => <DressedBlock key={i} x={1448 - (i % 2 ? 40 : 52)} y={232 + i * 54} w={i % 2 ? 40 : 52} h={50} seed={700 + i} tone="#e3cf9f" />)}
          {Array.from({ length: 7 }, (_, i) => <DressedBlock key={`l${i}`} x={67} y={590 + i * 34} w={i % 2 ? 44 : 60} h={32} seed={800 + i} tone="#e3cf9f" />)}
        </g>
        {/* roof: Arab tiles along both slopes, with the eave band */}
        <g>
          <path d="M353 182 L800 52 L1448 232" fill="none" stroke="#2a1506" strokeWidth="38" opacity="0.25" filter="url(#f-blur10)" transform="translate(0 26)" />
          <path d="M340 178 L800 40 L1468 232 L1468 252 L1450 258 L800 70 L360 204Z" fill="#b5663d" />
          <g filter="url(#f-clay)">{Array.from({ length: 60 }, (_, i) => { const t = i / 59; const x = i < 22 ? 340 + (800 - 340) * (i / 21) : 800 + (1462 - 800) * ((i - 22) / 37); const y = i < 22 ? 178 - (178 - 40) * (i / 21) + 14 : 40 + (232 - 40) * ((i - 22) / 37) + 14; return <ellipse key={i} cx={x} cy={y + 8} rx="7.5" ry="6" fill={['#b3643e', '#c0734a', '#a45836', '#c9794d'][i % 4]} stroke="#6b3319" strokeWidth="1" opacity={t > 2 ? 0 : 1} />; })}</g>
          <path d="M353 190 L800 62 L1448 242" fill="none" stroke="#7d3f25" strokeWidth="5" opacity="0.8" />
          <path d="M340 178 L800 40 L1468 232" fill="none" stroke="#e1a070" strokeWidth="2" opacity="0.55" />
          <ellipse cx="800" cy="40" rx="11" ry="9" fill="#bd6f46" stroke="#6b3319" strokeWidth="1.4" />
          {/* roof shadow on wall */}
          <path d="M353 196 L800 66 L1448 246 V300 L800 120 L353 250Z" fill="#2a1506" opacity="0.28" filter="url(#f-blur10)" />
        </g>
        {/* chimney */}
        <g>
          <rect x="378" y="74" width="80" height="94" fill="#d9bb86" />
          <rect x="378" y="74" width="80" height="94" fill="url(#g-stone-shade)" />
          <rect x="370" y="62" width="96" height="16" fill="#e3cd9f" stroke="#8f7248" />
          <rect x="388" y="86" width="22" height="26" fill="#2a1a0c" opacity="0.7" /><rect x="426" y="86" width="22" height="26" fill="#2a1a0c" opacity="0.7" />
          <g filter="url(#f-stone)"><rect x="378" y="74" width="80" height="94" fill="#d9bb86" opacity="0.4" /></g>
        </g>

        {/* gable window with flower box */}
        <g>
          <path d="M770 188 V150 a30 30 0 0 1 60 0 V188Z" fill="#2c3a34" stroke="#4a2f1a" strokeWidth="5" />
          <path d="M776 186 V152 a24 24 0 0 1 24 -24 L776 186Z" fill="#9db9c8" opacity="0.3" />
          <line x1="800" y1="124" x2="800" y2="188" stroke="#4a2f1a" strokeWidth="4" />
          <path d="M752 126 a48 44 0 0 1 96 0" fill="none" stroke="#e2cd9d" strokeWidth="14" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${752 + i * 10.7} 126 a48 44 0 0 1 ${10.7} 0`} stroke="#8f7248" strokeWidth="1" fill="none" />)}
          <rect x="754" y="196" width="100" height="26" fill="#6a4423" stroke="#2a1a0c" strokeWidth="2" /><rect x="754" y="196" width="100" height="5" fill="#e6c08a" opacity="0.4" />
          <Leafy cx={804} cy={192} rx={46} ry={11} n={50} seed={11} tones={['#4f7a3a', '#62903f', '#3d6430']} size={[6, 11]} />
          {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={768 + (i % 5) * 18 + (i > 4 ? 8 : 0)} cy={186 - (i % 3) * 4} r="4" fill={['#d6453a', '#f2b84b', '#e87b9a'][i % 3]} />)}
        </g>

        {/* upper windows */}
        <Frame x={439} y={308} w={74} h={117} seed={1} />
        <Frame x={766} y={308} w={77} h={117} seed={2} />
        <Frame x={1119} y={308} w={69} h={117} seed={3} />
        {/* lower windows with flower pots */}
        <Frame x={412} y={576} w={90} h={115} seed={4} />
        <Frame x={1108} y={580} w={90} h={115} seed={5} />
        {[[457, 690], [1153, 694]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 54} y={y - 4} width="108" height="22" fill="#6a4423" stroke="#2a1a0c" strokeWidth="2" />
            <Leafy cx={x} cy={y - 10} rx={54} ry={14} n={70} seed={20 + i} tones={['#4f7a3a', '#62903f', '#3d6430']} size={[7, 13]} />
            {Array.from({ length: 12 }, (_, j) => <circle key={j} cx={x - 46 + j * 8} cy={y - 14 - (j % 3) * 5} r="4.4" fill={['#e8a02a', '#d6453a', '#f2d24b'][j % 3]} />)}
          </g>
        ))}

        <Lantern x={601} y={560} /><Lantern x={1002} y={560} />

        {/* portal: voussoirs + jambs + threshold */}
        <g>
          <ellipse cx="800" cy="680" rx="260" ry="260" fill="#2a1506" opacity="0.3" filter="url(#f-blur24)" />
          {(() => {
            const cx = 800, sy = 628, rr = 102, o = 168, n = 17;
            const P = (a: number, rad: number) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(sy - Math.sin(a) * rad).toFixed(1)}`;
            return (
              <g>
                {Array.from({ length: n }, (_, i) => {
                  const a0 = Math.PI - (i / n) * Math.PI, a1 = Math.PI - ((i + 1) / n) * Math.PI, g = 0.008;
                  const oo = o + (i === 8 ? 12 : 0);
                  return <path key={i} d={`M${P(a0 - g, rr)} L${P(a0 - g, oo)} L${P(a1 + g, oo)} L${P(a1 + g, rr)}Z`} fill={['#e4d0a0', '#dcc592', '#ead8ae', '#d3bb88'][i % 4]} stroke="#8f7248" strokeWidth="1.4" />;
                })}
              </g>
            );
          })()}
          {Array.from({ length: 6 }, (_, i) => <g key={i}><DressedBlock x={698 - 62 + (i % 2) * 8} y={628 + i * 31} w={62 - (i % 2) * 8} h={30} seed={900 + i} tone="#e4d0a0" /><DressedBlock x={903} y={628 + i * 31} w={62 - (i % 2) * 8} h={30} seed={920 + i} tone="#e4d0a0" /></g>)}
          <path d="M698 818 V628 a102.5 102.5 0 0 1 205 0 V818Z" fill="#1e140a" />
          <path d="M700 818 V628 a100.5 100.5 0 0 1 201 0 V818Z" fill="#7a4a24" />
          <g filter="url(#f-wood)"><path d="M700 818 V628 a100.5 100.5 0 0 1 201 0 V818Z" fill="#8a5a2c" /></g>
          <clipPath id="dr"><path d="M700 818 V628 a100.5 100.5 0 0 1 201 0 V818Z" /></clipPath>
          <g clipPath="url(#dr)">
            {Array.from({ length: 11 }, (_, i) => <line key={i} x1={700 + i * 18.4} y1="520" x2={700 + i * 18.4} y2="818" stroke="#2a1608" strokeWidth="1.6" opacity="0.6" />)}
            <rect x="700" y="520" width="201" height="298" fill="url(#g-wood-shade)" opacity="0.4" />
            {[690, 760].map((y) => Array.from({ length: 12 }, (_, i) => <Nail key={`${y}${i}`} cx={706 + i * 17.4} cy={y} r={1.9} />))}
            <rect x="798" y="520" width="5" height="298" fill="#120a04" opacity="0.7" />
            <circle cx="800" cy="710" r="11" fill="none" stroke="#1d1a17" strokeWidth="4" /><circle cx="800" cy="698" r="4" fill="#1d1a17" />
          </g>
          <path d="M650 818 H950 L962 832 H640Z" fill="#dcc592" stroke="#8f7248" /><rect x="640" y="832" width="322" height="8" fill="#b79d68" />
        </g>

        {/* wall base shadow */}
        <rect x="67" y="800" width="1381" height="34" fill="url(#g-up-shadow)" opacity="0.5" />
      </g>

      {/* right olive */}
      <g>
        <path d="M1520 840 C 1524 760 1500 700 1516 640" stroke="#6e5a44" strokeWidth="16" fill="none" />
        <Leafy cx={1530} cy={560} rx={120} ry={180} n={420} seed={33} tones={OLIVE} size={[7, 14]} />
      </g>
      {/* shrubs, lavender and path */}
      <path d="M640 830 H950 L1100 1000 H470Z" fill="#cdb98c" />
      <g filter="url(#f-plaster)" opacity="0.5"><path d="M640 830 H950 L1100 1000 H470Z" fill="#e0cf9f" /></g>
      {Array.from({ length: 60 }, (_, i) => { const q = rng(300 + i); const row = Math.floor(i / 6), col = i % 6; const y = 840 + row * 16 + row * row * 0.9, wd = 36 + row * 9; const x0 = 650 - row * 18 + col * ((300 + row * 36) / 6); return <path key={i} d={`M${x0} ${y} h${wd * (0.85 + q() * 0.25)} l${q() * 6} ${12 + row * 1.5} h${-wd * 0.9} z`} fill={['#d9c392', '#c9b17f', '#e2cf9f', '#bfa774'][i % 4]} stroke="#8f7a50" strokeWidth="1.2" opacity="0.9" />; })}
      {[[640, 850, 300, 60], [700, 870, 220, 80], [800, 880, 220, 100], [740, 920, 200, 80], [660, 960, 180, 40], [860, 945, 220, 60], [750, 985, 190, 40]].map(([x, y, w, h], i) => (
        <path key={i} d={`M${x} ${y} h${w} l${-6 + (i % 2) * 14} ${h * 0.4} h${-w - 10} z`} fill="none" stroke="#4a3920" strokeWidth="2.2" opacity="0.45" />
      ))}
      <Leafy cx={290} cy={810} rx={170} ry={44} n={200} seed={8} tones={['#7d9a5c', '#93ad6a', '#6a8650', '#a8bd7a']} size={[12, 22]} />
      <Leafy cx={1200} cy={810} rx={170} ry={34} n={150} seed={9} tones={['#7d9a5c', '#93ad6a', '#6a8650']} size={[10, 18]} />
      {[[120, 930], [270, 960], [440, 905], [1120, 880], [1280, 900]].map(([x, y], i) => (
        <g key={i}>
          {Array.from({ length: 36 }, (_, j) => { const q = rng(i * 50 + j); const px = x + (q() - 0.5) * 220, py = y - q() * 16, h = 40 + q() * 46, l = (q() - 0.5) * 18; return <g key={j}><path d={`M${px} ${py} q${l * 0.4} ${-h * 0.5} ${l} ${-h}`} stroke="#6f7a4c" strokeWidth="1.6" fill="none" />{Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={px + l + (k % 2 ? 1.5 : -1.5)} cy={py - h + k * 4 - 6} rx="3" ry="4" fill={['#8e7ab5', '#7d69a8', '#a392c4'][k % 3]} />)}</g>; })}
          <Leafy cx={x} cy={y - 6} rx={110} ry={16} n={50} seed={60 + i} tones={['#72855a', '#869a66', '#667a50']} size={[10, 17]} />
        </g>
      ))}

      {/* big olive, left (foreground) */}
      <g>
        <g><path d="M-40 900 C -10 800 -30 720 10 660 C 40 610 20 540 60 460 L 112 474 C 92 540 120 600 96 660 C 120 740 120 820 150 900Z" fill="#7a6650" /></g>
        <path d="M10 660 C 40 610 20 540 60 460" stroke="#2c2218" strokeWidth="3" fill="none" opacity="0.5" />
        <path d="M70 500 C 150 450 230 390 290 320 M80 470 C 80 380 130 290 190 220 M85 520 C 170 530 250 500 320 430" stroke="#7a6650" strokeWidth="20" fill="none" strokeLinecap="round" />
        <Leafy cx={170} cy={250} rx={290} ry={250} n={900} seed={7} tones={OLIVE} size={[7, 14]} />
        <Leafy cx={90} cy={560} rx={170} ry={110} n={400} seed={17} tones={OLIVE} size={[7, 14]} />
      </g>

      <rect width="1600" height="1000" fill="url(#vig)" />
      <rect width="1600" height="1000" filter="url(#f-grain)" opacity="0.6" />
    </Svg>
  );
}

/* helper re-exports for other scenes */
export type { ReactElement };
export { TileRoof, WoodPlanks };
