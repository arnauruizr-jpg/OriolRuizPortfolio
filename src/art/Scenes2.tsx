/** Hall, bedroom, office and garden, redrawn after the reference photographs. Coordinates come from the 1672×941 sources. */
import type { ReactElement } from 'react';
import { DressedBlock, Masonry, Nail } from './materials';
import { GOLD, Leafy, Svg } from './Scenes';
import { rng } from './util';

const K = 1600 / 1506;
const KY = 1000 / 941;
const mk = (L: number) => ({
  x: (v: number) => +((v - L) * K).toFixed(1),
  y: (v: number) => +(v * KY).toFixed(1),
  w: (v: number) => +(v * K).toFixed(1),
});

const STONE = { palette: GOLD, weathered: 0.14, mortar: '#a88c5c', lift: 0.26 };
const OLIVE = ['#8d9a6c', '#a3ae82', '#77865a', '#b6bf98', '#667550', '#c4ccaa', '#5b6a45'];

function Beam({ pts, seed }: { pts: string; seed: number }) {
  return (
    <g>
      <path d={pts} fill="#8a5326" />
      <g filter="url(#f-wood)"><path d={pts} fill="#9a602c" /></g>
      <path d={pts} fill="url(#g-wood-shade)" opacity={0.5 + (seed % 3) * 0.05} />
      <path d={pts} fill="none" stroke="#3a210d" strokeWidth="2" />
    </g>
  );
}

const PLASTER = (y0: number, y1: number, tone: string) => (
  <g>
    <rect y={y0} width="1600" height={y1 - y0} fill={tone} />
    <g filter="url(#f-plaster)"><rect y={y0} width="1600" height={y1 - y0} fill={tone} opacity="0.8" /></g>
  </g>
);

function StoneFloor({ y0, light }: { y0: number; light?: { x: number; w: number }[] }) {
  const r = rng(12);
  const slabs: ReactElement[] = [];
  let y = y0, h = 26, row = 0;
  while (y < 1000) {
    let x = -((row * 70) % 160);
    while (x < 1600) {
      const w = 130 + r() * 110 + row * 14;
      slabs.push(<path key={`${row}-${x}`} d={`M${x + 2} ${y + 1} H${x + w - 2} L${x + w - 4 + (r() - 0.5) * 8} ${y + h - 1} H${x + 4}Z`} fill={['#e6d1a2', '#dcc490', '#eed9ac', '#d3b982', '#e2cb9a'][Math.floor(r() * 5)]} stroke="#8f7a50" strokeWidth="1.6" />);
      x += w;
    }
    y += h; h *= 1.22; row++;
  }
  return (
    <g>
      <rect y={y0} width="1600" height={1000 - y0} fill="#b89c6a" />
      <g filter="url(#f-stone)">{slabs}</g>
      <rect y={y0} width="1600" height={1000 - y0} fill="#ffe7b0" opacity="0.2" style={{ mixBlendMode: 'screen' }} />
      {(light ?? []).map((l, i) => <path key={i} d={`M${l.x} ${y0 + 20} h${l.w} l${l.w * 0.3} ${1000 - y0} h${-l.w} z`} fill="#fff6d6" opacity="0.5" filter="url(#f-blur10)" />)}
      <rect y={y0 - 4} width="1600" height="40" fill="url(#g-up-shadow)" opacity="0.45" transform={`translate(0 ${0})`} />
    </g>
  );
}

function PlankDoor({ x, y, w, h, arch = 0, seed, tone = '#95602c', studs = true }: { x: number; y: number; w: number; h: number; arch?: number; seed: number; tone?: string; studs?: boolean }) {
  const id = `pd${seed}`;
  const d = arch ? `M${x} ${y + h} V${y + arch} Q${x} ${y} ${x + w / 2} ${y} Q${x + w} ${y} ${x + w} ${y + arch} V${y + h}Z` : `M${x} ${y + h} V${y + 10} Q${x} ${y} ${x + 10} ${y} H${x + w - 10} Q${x + w} ${y} ${x + w} ${y + 10} V${y + h}Z`;
  const planks = Math.round(w / 26);
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="#1e1006" transform="translate(0 0)" />
      <g clipPath={`url(#${id})`}>
        <g filter="url(#f-wood)"><rect x={x} y={y} width={w} height={h} fill={tone} /></g>
        {Array.from({ length: planks + 1 }, (_, i) => <line key={i} x1={x + i * (w / planks)} y1={y} x2={x + i * (w / planks)} y2={y + h} stroke="#2e1708" strokeWidth="2" opacity="0.75" />)}
        {Array.from({ length: planks }, (_, i) => <rect key={`t${i}`} x={x + i * (w / planks) + 3} y={y} width={(w / planks) * 0.25} height={h} fill={i % 2 ? '#c88a4c' : '#a8702f'} opacity="0.25" />)}
        <rect x={x} y={y} width={w} height={h} fill="url(#g-wood-shade)" opacity="0.4" />
        {studs ? [0.38, 0.72].map((f) => Array.from({ length: planks * 2 }, (_, i) => <Nail key={`${f}${i}`} cx={x + 6 + i * ((w - 12) / (planks * 2 - 1))} cy={y + h * f} r={1.9} />)) : null}
        <rect x={x} y={y + h - 14} width={w} height="14" fill="url(#g-up-shadow)" opacity="0.5" />
      </g>
      <path d={d} fill="none" stroke="#2a1608" strokeWidth="3" />
    </g>
  );
}

function Finish() {
  return (
    <g>
      <defs>
        <radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="55%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#1a0d03" stopOpacity="0.45" /></radialGradient>
        <linearGradient id="warm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc780" stopOpacity="0.26" /><stop offset="1" stopColor="#ff9a3a" stopOpacity="0.18" /></linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="#ffb55a" opacity="0.5" style={{ mixBlendMode: 'multiply' }} />
      <rect width="1600" height="1000" fill="url(#warm)" />
      <rect width="1600" height="1000" fill="url(#vig)" />
      <rect width="1600" height="1000" filter="url(#f-grain)" opacity="0.5" />
    </g>
  );
}

/* ======================================================================== HALL */
export function HallScene() {
  const { x, y } = mk(83);
  const r = rng(3);
  return (
    <Svg>
      <Masonry x={0} y={60} w={1600} h={800} opts={{ seed: 41, course: 26, length: 56, ...STONE }} />
      {PLASTER(0, 110, '#ead6ae')}
      {/* ceiling beams (converging) */}
      {[-60, 130, 330, 560, 800, 1040, 1260, 1480, 1680].map((tx, i) => {
        const bx = 800 + (tx - 800) * 0.74, w = 78, bw = 52;
        return <Beam key={i} seed={i} pts={`M${tx - w / 2} 0 H${tx + w / 2} L${bx + bw / 2} 128 H${bx - bw / 2}Z`} />;
      })}
      <rect y="100" width="1600" height="46" fill="url(#g-down-shadow)" opacity="0.5" />

      {/* LEFT door: arched plank door, stone surround */}
      <g>
        <path d={`M${x(105)} ${y(790)} V${y(400)} Q${x(105)} ${y(240)} ${x(290)} ${y(240)} Q${x(470)} ${y(240)} ${x(470)} ${y(400)} V${y(790)}Z`} fill="#e3cd9d" stroke="#8f7248" strokeWidth="2" />
        <path d={`M${x(105)} ${y(790)} V${y(400)} Q${x(105)} ${y(240)} ${x(290)} ${y(240)} Q${x(470)} ${y(240)} ${x(470)} ${y(400)} V${y(790)}Z`} fill="url(#g-stone-shade)" />
        {Array.from({ length: 14 }, (_, i) => { const a = Math.PI + (i / 13) * Math.PI; return <line key={i} x1={x(290) + Math.cos(a) * 120} y1={y(405) + Math.sin(a) * 160} x2={x(290) + Math.cos(a) * 190} y2={y(405) + Math.sin(a) * 160 * 1.0} stroke="#8f7248" strokeWidth="1.6" />; })}
        {Array.from({ length: 6 }, (_, i) => <g key={i}><line x1={x(105)} x2={x(172)} y1={y(420 + i * 62)} y2={y(420 + i * 62)} stroke="#8f7248" strokeWidth="1.6" /><line x1={x(414)} x2={x(470)} y1={y(420 + i * 62)} y2={y(420 + i * 62)} stroke="#8f7248" strokeWidth="1.6" /></g>)}
        <PlankDoor x={x(172)} y={y(305)} w={x(414) - x(172)} h={y(788) - y(305)} arch={y(95)} seed={1} />
        <rect x={x(375)} y={y(540)} width="38" height="9" rx="4" fill="#1d1a17" /><rect x={x(385)} y={y(545)} width="14" height="52" rx="4" fill="#1d1a17" />
        {[0.3, 0.82].map((f) => <rect key={f} x={x(172)} y={y(305) + (y(788) - y(305)) * f} width="60" height="9" fill="#1d1a17" />)}
      </g>

      {/* CENTRE door: large double door under a stone lintel */}
      <g>
        <ellipse cx="800" cy="640" rx="320" ry="260" fill="#2a1506" opacity="0.3" filter="url(#f-blur24)" />
        <path d={`M${x(575)} ${y(790)} V${y(300)} Q${x(575)} ${y(195)} ${x(680)} ${y(195)} H${x(980)} Q${x(1085)} ${y(195)} ${x(1085)} ${y(300)} V${y(790)}Z`} fill="#e3cd9d" stroke="#8f7248" strokeWidth="2" />
        {Array.from({ length: 7 }, (_, i) => <g key={i}><DressedBlock x={x(575)} y={y(300 + i * 70)} w={x(665) - x(575)} h={y(68)} seed={20 + i} tone="#e6d3a5" /><DressedBlock x={x(1012)} y={y(300 + i * 70)} w={x(1085) - x(1012)} h={y(68)} seed={30 + i} tone="#e6d3a5" /></g>)}
        {Array.from({ length: 9 }, (_, i) => <DressedBlock key={i} x={x(610) + i * 51} y={y(200)} w={50} h={y(78)} seed={50 + i} tone="#e6d3a5" />)}
        <PlankDoor x={x(665)} y={y(272)} w={x(1012) - x(665)} h={y(785) - y(272)} seed={2} tone="#a2682f" />
        <rect x={x(837) - 3} y={y(272)} width="6" height={y(785) - y(272)} fill="#150a03" opacity="0.7" />
        <circle cx={x(840)} cy={y(462)} r="19" fill="none" stroke="#1d1a17" strokeWidth="6" /><circle cx={x(840)} cy={y(440)} r="7" fill="#1d1a17" />
        <rect x={x(990)} y={y(540)} width="8" height="46" rx="3" fill="#1d1a17" />
      </g>

      {/* RIGHT door: glazed arched double door */}
      <g>
        <path d={`M${x(1180)} ${y(790)} V${y(420)} Q${x(1180)} ${y(250)} ${x(1380)} ${y(250)} Q${x(1578)} ${y(250)} ${x(1578)} ${y(420)} V${y(790)}Z`} fill="#e3cd9d" stroke="#8f7248" strokeWidth="2" />
        {Array.from({ length: 14 }, (_, i) => { const a = Math.PI + (i / 13) * Math.PI; return <line key={i} x1={x(1380) + Math.cos(a) * 140 * K} y1={y(420) + Math.sin(a) * 165} x2={x(1380) + Math.cos(a) * 198 * K} y2={y(420) + Math.sin(a) * 165} stroke="#8f7248" strokeWidth="1.6" />; })}
        <clipPath id="gl"><path d={`M${x(1243)} ${y(785)} V${y(430)} Q${x(1243)} ${y(305)} ${x(1379)} ${y(305)} Q${x(1515)} ${y(305)} ${x(1515)} ${y(430)} V${y(785)}Z`} /></clipPath>
        <g clipPath="url(#gl)">
          <rect x={x(1243)} y={y(300)} width={x(1515) - x(1243)} height={y(500)} fill="#bcd4d6" />
          <rect x={x(1243)} y={y(500)} width={x(1515) - x(1243)} height={y(300)} fill="#7e9a58" />
          <Leafy cx={x(1380)} cy={y(430)} rx={130} ry={110} n={260} seed={5} tones={OLIVE} size={[6, 12]} />
          <path d={`M${x(1400)} ${y(620)} C ${x(1420)} ${y(540)} ${x(1440)} ${y(480)} ${x(1480)} ${y(420)}`} stroke="#6f5a44" strokeWidth="16" fill="none" />
          <rect x={x(1243)} y={y(560)} width={x(1515) - x(1243)} height={y(140)} fill="#b8a574" opacity="0.7" />
          <path d={`M${x(1250)} ${y(330)} h${x(1380) - x(1250)} L${x(1250)} ${y(520)}Z`} fill="#fff" opacity="0.22" />
        </g>
        <g stroke="#6a3d17" strokeWidth="9" fill="none">
          <path d={`M${x(1243)} ${y(785)} V${y(430)} Q${x(1243)} ${y(305)} ${x(1379)} ${y(305)} Q${x(1515)} ${y(305)} ${x(1515)} ${y(430)} V${y(785)}Z`} />
          <line x1={x(1379)} y1={y(305)} x2={x(1379)} y2={y(785)} strokeWidth="11" />
          {[430, 535, 630].map((v) => <line key={v} x1={x(1243)} y1={y(v)} x2={x(1515)} y2={y(v)} strokeWidth="6" />)}
        </g>
        <g filter="url(#f-wood)"><rect x={x(1250)} y={y(632)} width={x(1508) - x(1250)} height={y(150)} fill="#8a5528" /></g>
        {[0, 1].map((i) => <rect key={i} x={x(1262) + i * (x(1385) - x(1262))} y={y(650)} width={x(1368) - x(1262)} height={y(115)} fill="none" stroke="#4a2810" strokeWidth="3" />)}
        <rect x={x(1360)} y={y(540)} width="9" height="46" rx="4" fill="#1d1a17" /><rect x={x(1395)} y={y(540)} width="9" height="46" rx="4" fill="#1d1a17" />
      </g>

      {/* left: bench with vase of lavender */}
      <g>
        <ellipse cx="60" cy="842" rx="130" ry="14" fill="#1a0d03" opacity="0.4" filter="url(#f-blur4)" />
        <g filter="url(#f-wood)"><rect x="-20" y={y(690)} width={x(110) + 20} height="34" fill="#8a5a2e" /></g>
        <rect x="-20" y={y(815) - 60} width="40" height="64" fill="#6b431f" />
        <g transform={`translate(${x(25)} ${y(700)})`}>
          <path d="M-26 0 q-14 -34 8 -50 q12 -8 30 0 q22 16 8 50z" fill="#cdb48a" stroke="#7a6240" /><path d="M-26 0 q-14 -34 8 -50 q12 -8 30 0 q22 16 8 50z" fill="url(#g-stone-shade)" />
          {Array.from({ length: 16 }, (_, i) => { const q = rng(i + 7); const dx = (q() - 0.5) * 70; return <g key={i}><path d={`M0 -48 q${dx * 0.4} -50 ${dx} -${110 + q() * 60}`} stroke="#6f7a4c" strokeWidth="2.2" fill="none" />{Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={dx} cy={-150 - q() * 30 + k * 7} rx="3.4" ry="5" fill={['#8e7ab5', '#7d69a8', '#a392c4'][k % 3]} />)}</g>; })}
        </g>
      </g>

      <StoneFloor y0={840} light={[{ x: 1040, w: 140 }, { x: 1230, w: 190 }, { x: 760, w: 90 }]} />
      {/* dappled light on the floor */}
      {Array.from({ length: 70 }, (_, i) => <ellipse key={i} cx={1000 + r() * 600} cy={850 + r() * 150} rx={14 + r() * 40} ry={5 + r() * 14} fill="#fff5d2" opacity={0.2 + r() * 0.25} filter="url(#f-blur4)" />)}
      <Finish />
    </Svg>
  );
}

/* ====================================================================== BEDROOM */
export function BedroomScene() {
  const { x, y } = mk(100);
  const r = rng(9);
  return (
    <Svg>
      {PLASTER(0, 1000, '#ebcaa0')}
      <rect width="1600" height="1000" fill="#f4d6ac" opacity="0.4" />
      <path d="M0 0 H1600 V1000 H1200 Q900 600 660 420 Q500 300 520 0Z" fill="#fff0cf" opacity="0.18" filter="url(#f-blur24)" />
      {/* stone left wall + niche */}
      <Masonry x={0} y={0} w={x(175)} h={1000} opts={{ seed: 61, course: 26, length: 52, ...STONE }} />
      <Masonry x={x(1555)} y={0} w={1600 - x(1555)} h={y(660)} opts={{ seed: 62, course: 26, length: 52, ...STONE }} />
      <Masonry x={x(175)} y={y(520)} w={x(560) - x(175)} h={y(125)} opts={{ seed: 63, course: 24, length: 44, ...STONE }} />
      {/* window in an arched stone niche */}
      <g>
        <path d={`M${x(180)} ${y(210)} Q${x(180)} ${y(85)} ${x(360)} ${y(85)} Q${x(545)} ${y(85)} ${x(545)} ${y(210)} V${y(520)} H${x(180)}Z`} fill="#8a6a40" />
        {Array.from({ length: 13 }, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; const cx = x(362), cy = y(210), rx = (x(545) - x(180)) / 2, ry = y(125); return <path key={i} d={`M${cx + Math.cos(a) * rx} ${cy + Math.sin(a) * ry} L${cx + Math.cos(a) * (rx - 50)} ${cy + Math.sin(a) * (ry - 36)}`} stroke="#8f7248" strokeWidth="5" />; })}
        <path d={`M${x(190)} ${y(212)} Q${x(190)} ${y(100)} ${x(362)} ${y(100)} Q${x(535)} ${y(100)} ${x(535)} ${y(212)} V${y(520)} H${x(190)}Z`} fill="#b99a64" />
        <rect x={x(265)} y={y(190)} width={x(500) - x(265)} height={y(310)} fill="#7a9ec4" />
        <rect x={x(265)} y={y(330)} width={x(500) - x(265)} height={y(170)} fill="#5f7f45" />
        <Leafy cx={x(330)} cy={y(330)} rx={60} ry={110} n={160} seed={12} tones={OLIVE} size={[6, 11]} />
        <path d={`M${x(265)} ${y(190)} h${x(380) - x(265)} L${x(265)} ${y(330)}Z`} fill="#fff" opacity="0.2" />
        <g stroke="#5a3718" strokeWidth="10" fill="none"><rect x={x(265)} y={y(190)} width={x(500) - x(265)} height={y(310)} /><line x1={x(383)} y1={y(190)} x2={x(383)} y2={y(500)} /><line x1={x(265)} y1={y(350)} x2={x(500)} y2={y(350)} /></g>
        <g filter="url(#f-wood)"><rect x={x(200)} y={y(185)} width={x(280) - x(200)} height={y(285)} fill="#a8672e" /><rect x={x(480)} y={y(185)} width={x(525) - x(480)} height={y(285)} fill="#a8672e" /></g>
        {[0, 1].map((i) => <rect key={i} x={x(210)} y={y(205 + i * 140)} width={x(270) - x(210)} height={y(120)} fill="none" stroke="#5a3718" strokeWidth="3" />)}
        <rect x={x(180)} y={y(500)} width={x(555) - x(180)} height={y(42)} fill="#d9bf8a" stroke="#8f7248" /><rect x={x(180)} y={y(500)} width={x(555) - x(180)} height={y(42)} fill="url(#g-stone-shade)" />
        <g transform={`translate(${x(310)} ${y(500)})`}><g filter="url(#f-clay)"><path d="M-24 0 h48 l-6 -50 h-36z" fill="#c0734a" /></g>{[-14, -4, 6, 14].map((d) => <path key={d} d={`M0 -48 q${d} -30 ${d * 1.8} -64`} stroke="#6f7a4c" strokeWidth="2.4" fill="none" />)}{[-14, -4, 6, 14].map((d, i) => <circle key={i} cx={d * 1.8} cy={-116 + (i % 2) * 8} r="6" fill="#8e7ab5" />)}</g>
      </g>
      {/* wall lamp */}
      <g><path d={`M${x(60)} ${y(400)} q10 -30 40 -26`} stroke="#2a2018" strokeWidth="4" fill="none" /><path d={`M${x(100)} ${y(372)} h50 q-4 40 -50 40z`} fill="#3a2e22" /><ellipse cx={x(118)} cy={y(412)} rx="70" ry="60" fill="url(#g-glow)" opacity="0.5" /></g>
      {/* ceiling beams */}
      <Beam pts={`M${x(105)} 0 H${x(1465)} V${y(52)} H${x(105)}Z`} seed={0} />
      <Beam pts={`M${x(160)} ${y(52)} H${x(1360)} V${y(88)} H${x(160)}Z`} seed={1} />
      <rect y={y(88)} width="1600" height="40" fill="url(#g-down-shadow)" opacity="0.4" />

      {/* floor */}
      <path d={`M${x(790)} ${y(745)} H1600 V1000 H${x(790)}Z`} fill="#c9783f" />
      <g filter="url(#f-clay)"><path d={`M${x(790)} ${y(745)} H1600 V1000 H${x(790)}Z`} fill="#c9783f" /></g>
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={x(790)} x2="1600" y1={y(745) + i * i * 4 + i * 14} y2={y(745) + i * i * 4 + i * 14} stroke="#7a3d17" strokeWidth="1.6" opacity="0.7" />)}
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={x(790) + i * 80} x2={x(790) + i * 110 - 140} y1={y(745)} y2="1000" stroke="#7a3d17" strokeWidth="1.4" opacity="0.5" />)}
      <path d={`M${x(815)} ${y(755)} h${x(1010) - x(815)} l-30 ${y(95)} h-${x(1010) - x(815)}Z`} fill="#fff1c4" opacity="0.5" filter="url(#f-blur4)" />
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1={x(830) + i * 40} x2={x(830) + i * 40 - 20} y1={y(756)} y2={y(850)} stroke="#a85a2a" strokeWidth="3" opacity="0.5" />)}
      <rect y={y(745) - 6} width="1600" height="14" fill="url(#g-down-shadow)" opacity="0.45" />
      {/* jute rug */}
      <g><path d={`M${x(780)} ${y(850)} H${x(1210)} L${x(1250)} 1000 H${x(700)}Z`} fill="#c9a66b" /><g filter="url(#f-plaster)" opacity="0.6"><path d={`M${x(780)} ${y(850)} H${x(1210)} L${x(1250)} 1000 H${x(700)}Z`} fill="#dcbf85" /></g>{Array.from({ length: 14 }, (_, i) => <line key={i} x1={x(780) + i * 36} x2={x(700) + i * 42} y1={y(850)} y2="1000" stroke="#8f7248" strokeWidth="1.2" opacity="0.5" />)}</g>

      {/* bookshelf right with the three books */}
      <g>
        <ellipse cx={x(1420)} cy={y(805)} rx="190" ry="14" fill="#1a0d03" opacity="0.4" filter="url(#f-blur4)" />
        <g filter="url(#f-wood)"><rect x={x(1235)} y={y(145)} width={x(1575) - x(1235)} height={y(660)} fill="#8a5326" /></g>
        <rect x={x(1235)} y={y(145)} width={x(1575) - x(1235)} height={y(660)} fill="url(#g-wood-shade)" opacity="0.5" />
        <rect x={x(1262)} y={y(165)} width={x(1548) - x(1262)} height={y(630)} fill="#5a3416" />
        {[262, 420, 575, 735].map((v) => <g key={v}><g filter="url(#f-wood)"><rect x={x(1250)} y={y(v)} width={x(1560) - x(1250)} height={y(16)} fill="#a2682f" /></g><rect x={x(1250)} y={y(v)} width={x(1560) - x(1250)} height="3" fill="#e0b070" opacity="0.5" /></g>)}
        {[[1278, 313, 62, 105, '#7a2e18'], [1360, 309, 64, 109, '#6e7a32'], [1444, 303, 76, 115, '#e6d29c']].map(([bx, by, bw, bh, c], i) => (
          <g key={i}>
            <rect x={x(bx as number)} y={y(by as number)} width={(bw as number) * K} height={bh as number} fill={c as string} stroke="#2a1608" strokeWidth="1.6" />
            <rect x={x(bx as number)} y={y(by as number)} width={(bw as number) * K} height={bh as number} fill="url(#g-wood-shade)" opacity="0.45" />
            <rect x={x(bx as number) + 4} y={y(by as number) + 10} width={(bw as number) * K - 8} height="4" fill="#e8d7a8" opacity="0.6" />
            <rect x={x(bx as number) + 4} y={y(by as number) + (bh as number) - 14} width={(bw as number) * K - 8} height="4" fill="#e8d7a8" opacity="0.5" />
          </g>
        ))}
        <g><rect x={x(1345)} y={y(455)} width={x(1450) - x(1345)} height={y(125)} fill="#7a4a22" stroke="#d9b070" strokeWidth="2" /><rect x={x(1358)} y={y(468)} width={x(1437) - x(1358)} height={y(100)} fill="#e8d7b8" /></g>
        <g><rect x={x(1320)} y={y(615)} width={x(1480) - x(1320)} height={y(75)} fill="#c49a58" /><g stroke="#8a6630" strokeWidth="1.4">{Array.from({ length: 10 }, (_, i) => <line key={i} x1={x(1320) + i * 17} y1={y(615)} x2={x(1320) + i * 17} y2={y(690)} />)}</g><rect x={x(1320)} y={y(615)} width={x(1480) - x(1320)} height="6" fill="#e0bf80" /></g>
        {/* ivy hanging from the top */}
        <g><g filter="url(#f-clay)"><path d={`M${x(1330)} ${y(180)} h${x(1440) - x(1330)} l-8 -50 h-90z`} fill="#c0734a" /></g><Leafy cx={x(1380)} cy={y(120)} rx={90} ry={34} n={80} seed={4} tones={['#4f7a3a', '#62903f', '#3d6430']} size={[10, 17]} /></g>
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${x(1245) - i * 10} ${y(150)} q-20 ${100 + i * 30} ${i * 8 - 10} ${200 + i * 50}`} stroke="#4a6a34" strokeWidth="2" fill="none" />)}
        <Leafy cx={x(1220)} cy={y(330)} rx={36} ry={200} n={150} seed={21} tones={['#4f7a3a', '#62903f', '#3d6430']} size={[9, 15]} />
      </g>
      {/* olive branch in a jar (right edge) */}
      <g><path d={`M${x(1640)} ${y(740)} v-100 q-30 -30 -6 -80 h48 q12 50 -6 80z`} fill="#d9c9a4" stroke="#8f7248" /><Leafy cx={x(1650)} cy={y(560)} rx={50} ry={90} n={70} seed={31} tones={OLIVE} size={[7, 13]} /></g>

      {/* desk with notebook (hotspot) */}
      <g>
        <g filter="url(#f-wood)"><path d={`M${x(1255)} ${y(700)} Q${x(1268)} ${y(672)} ${x(1320)} ${y(672)} H1600 V${y(770)} H${x(1255)}Z`} fill="#9a6a3a" /></g>
        <path d={`M${x(1255)} ${y(700)} Q${x(1268)} ${y(672)} ${x(1320)} ${y(672)} H1600 V${y(770)} H${x(1255)}Z`} fill="url(#g-wood-shade)" opacity="0.4" />
        <rect x={x(1300)} y={y(770)} width="320" height="260" fill="#6e451f" /><g filter="url(#f-wood)"><rect x={x(1300)} y={y(770)} width="320" height="260" fill="#7a4e22" /></g>
        <rect x={x(1330)} y={y(800)} width="240" height="130" fill="#855826" stroke="#2a1608" strokeWidth="3" /><circle cx={x(1360)} cy={y(900)} r="9" fill="#e2c07a" stroke="#6f4a1c" />
        <path d={`M${x(1380)} ${y(752)} L${x(1556)} ${y(704)} L${x(1578)} ${y(728)} L${x(1400)} ${y(776)}Z`} fill="#6a3417" stroke="#2a1608" strokeWidth="2" />
        <path d={`M${x(1388)} ${y(748)} L${x(1550)} ${y(703)} L${x(1556)} ${y(712)} L${x(1393)} ${y(758)}Z`} fill="#f2e6c6" />
        <path d={`M${x(1566)} ${y(710)} q10 24 -6 60`} stroke="#e8c06a" strokeWidth="4" fill="none" />
      </g>

      {/* bed (left): headboard, pillows, cushion, blanket */}
      <g>
        <ellipse cx="320" cy="985" rx="440" ry="20" fill="#1a0d03" opacity="0.3" filter="url(#f-blur10)" />
        <g filter="url(#f-wood)"><path d={`M0 ${y(495)} Q${x(70)} ${y(480)} ${x(135)} ${y(500)} L${x(135)} ${y(610)} H0Z`} fill="#8a5326" /></g>
        <circle cx={x(120)} cy={y(500)} r="14" fill="#6b4120" />
        <path d={`M0 ${y(540)} Q${x(110)} ${y(520)} ${x(190)} ${y(545)} L${x(180)} ${y(720)} H0Z`} fill="#f2e2c6" />
        <path d={`M0 ${y(600)} Q${x(80)} ${y(560)} ${x(185)} ${y(580)}`} stroke="#d2bb94" strokeWidth="3" fill="none" />
        <path d={`M${x(105)} ${y(582)} Q${x(160)} ${y(540)} ${x(235)} ${y(548)} L${x(290)} ${y(630)} Q${x(250)} ${y(700)} ${x(168)} ${y(690)}Z`} fill="#7f8a4e" /><g filter="url(#f-plaster)" opacity="0.7"><path d={`M${x(105)} ${y(582)} Q${x(160)} ${y(540)} ${x(235)} ${y(548)} L${x(290)} ${y(630)} Q${x(250)} ${y(700)} ${x(168)} ${y(690)}Z`} fill="#96a15f" /></g>
        <path d={`M0 ${y(640)} Q${x(240)} ${y(610)} ${x(560)} ${y(640)} L${x(800)} ${y(740)} L${x(780)} 1000 H0Z`} fill="#f1e1c3" />
        {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${r() * 700} ${y(700 + r() * 220)} q${40 + r() * 60} ${-10 - r() * 14} ${90 + r() * 80} ${r() * 12}`} stroke="#c9b390" strokeWidth="2" fill="none" opacity="0.7" />)}
        <path d={`M${x(495)} ${y(635)} Q${x(640)} ${y(625)} ${x(790)} ${y(690)} L${x(800)} ${y(930)} Q${x(660)} ${y(940)} ${x(500)} ${y(910)}Z`} fill="#90985c" /><g filter="url(#f-plaster)" opacity="0.8"><path d={`M${x(495)} ${y(635)} Q${x(640)} ${y(625)} ${x(790)} ${y(690)} L${x(800)} ${y(930)} Q${x(660)} ${y(940)} ${x(500)} ${y(910)}Z`} fill="#a9b070" /></g>
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${x(510) + i * 22} ${y(650 + i * 4)} q${14 + (i % 3) * 8} ${100} ${(i % 2 ? 1 : -1) * 6} ${y(250)}`} stroke="#70793f" strokeWidth="2" fill="none" opacity="0.6" />)}
        <path d={`M${x(495)} ${y(910)} Q${x(660)} ${y(940)} ${x(800)} ${y(930)}`} stroke="#d6c08a" strokeWidth="4" strokeDasharray="3 6" fill="none" />
      </g>
      {Array.from({ length: 40 }, (_, i) => { const q = rng(i + 200); return <circle key={i} cx={x(560) + q() * 600} cy={y(250) + q() * 480} r={1 + q() * 1.6} fill="#fff8e0" opacity={0.25 + q() * 0.4} />; })}
      <Finish />
    </Svg>
  );
}

/* ======================================================================= OFFICE */
export function OfficeScene() {
  const books: ReactElement[] = [];
  const cols = ['#7a2e18', '#2f4a3a', '#c9b47c', '#8a5a2e', '#e2d3a6', '#4a3a2a', '#a8452a', '#58704a'];
  const shelf = (x0: number, x1: number, yb: number, seed: number) => {
    const q = rng(seed);
    let x = x0;
    while (x < x1 - 14) {
      const w = 12 + q() * 16, h = 56 + q() * 38;
      books.push(<g key={`${seed}-${x}`}><rect x={x} y={yb - h} width={w} height={h} fill={cols[Math.floor(q() * cols.length)]} stroke="#2a1608" strokeWidth="1.2" /><rect x={x} y={yb - h} width={w} height={h} fill="url(#g-wood-shade)" opacity="0.4" /><rect x={x + 2} y={yb - h + 8} width={w - 4} height="3" fill="#e8d7a8" opacity="0.6" /></g>);
      x += w + 1;
    }
  };
  shelf(1060, 1500, 426, 1);
  shelf(1060, 1200, 572, 2);
  shelf(1250, 1500, 572, 3);
  shelf(640, 1030, 576, 4);
  return (
    <Svg>
      {PLASTER(0, 1000, '#e7c597')}
      <rect x="1100" y="0" width="500" height="1000" fill="#c89a62" opacity="0" />
      {/* left stone wall + window */}
      <Masonry x={0} y={0} w={190} h={700} opts={{ seed: 71, course: 26, length: 52, ...STONE }} />
      <Masonry x={1510} y={0} w={90} h={700} opts={{ seed: 73, course: 26, length: 52, ...STONE }} />
      <rect x="2" y="30" width="110" height="420" fill="#8bb0d0" />
      <rect x="2" y="300" width="110" height="150" fill="#6a8a4a" />
      <path d="M2 30 h110 v-24 H2z" fill="#6f4a22" />
      <g filter="url(#f-wood)"><rect x="80" y="90" width="136" height="400" fill="#a8672e" /></g>
      <rect x="80" y="90" width="136" height="400" fill="url(#g-wood-shade)" opacity="0.5" />
      {[0, 1, 2].map((i) => <rect key={i} x="92" y={106 + i * 128} width="112" height="108" fill="none" stroke="#5a3718" strokeWidth="3" />)}
      <g filter="url(#f-stone)"><rect x="0" y="500" width="210" height="60" fill="#d9bf8a" /></g>
      <rect x="0" y="545" width="300" height="30" fill="#cdb485" stroke="#8f7248" />
      {/* ceiling beam */}
      <Beam pts="M290 0 H1560 V50 H290Z" seed={0} />
      <rect x="290" y="50" width="1270" height="40" fill="url(#g-down-shadow)" opacity="0.4" />
      {/* back shelving unit */}
      <g>
        {/* lower credenza */}
        <g filter="url(#f-wood)"><rect x="330" y="440" width="720" height="262" fill="#7d4a22" /></g>
        <rect x="330" y="440" width="720" height="262" fill="url(#g-wood-shade)" opacity="0.45" />
        <rect x="610" y="452" width="430" height="236" fill="#4a2a12" />
        <rect x="610" y="578" width="430" height="12" fill="#a2682f" />
        {/* tall bookcase */}
        <g filter="url(#f-wood)"><rect x="1040" y="280" width="480" height="422" fill="#7d4a22" /></g>
        <rect x="1040" y="280" width="480" height="422" fill="url(#g-wood-shade)" opacity="0.45" />
        <rect x="1054" y="296" width="452" height="130" fill="#4a2a12" />
        <rect x="1054" y="440" width="452" height="130" fill="#4a2a12" />
        <rect x="1054" y="584" width="452" height="104" fill="#4a2a12" />
        {[428, 574].map((yy) => <rect key={yy} x="1046" y={yy} width="468" height="14" fill="#a2682f" />)}
        {books}
        {[0, 1].map((r2) => [0, 1].map((c) => <g key={`${r2}${c}`}><rect x={346 + c * 124} y={452 + r2 * 56} width="116" height="48" fill="#8a5628" stroke="#2a1608" strokeWidth="2.4" /><rect x={390 + c * 124} y={472 + r2 * 56} width="28" height="6" rx="3" fill="#e0b668" /></g>))}
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={392 + i * 42} y="590" width="40" height="92" fill="#e8dfc6" stroke="#8a7a58" strokeWidth="1.6" /><rect x={401 + i * 42} y="602" width="22" height="22" fill="#fff" stroke="#a89a78" /></g>)}
        <g transform="translate(1000 440)"><path d="M-14 -4 q-14 -44 0 -66 q10 -12 22 -4 q8 26 -6 70z" fill="#c0734a" stroke="#6f3a1a" /></g>
        {[0, 1].map((i) => <g key={i}><rect x={1210 + i * 56} y="622" width="48" height="52" fill="#c9a060" stroke="#7a5a28" strokeWidth="2" />{Array.from({ length: 5 }, (_, k) => <line key={k} x1={1210 + i * 56} x2={1258 + i * 56} y1={632 + k * 10} y2={632 + k * 10} stroke="#8a6630" />)}</g>)}
        <g filter="url(#f-wood)"><rect x="670" y="565" width="270" height="130" fill="#8a5326" /></g>
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={690 + i * 40} y="578" width="16" height="110" fill="#5a3416" />)}
        <rect x="670" y="565" width="270" height="12" fill="#a2682f" />
      </g>
      {/* ivy + pot top right */}
      <g><g filter="url(#f-clay)"><path d="M1460 192 h44 l-6 -56 h-32z" fill="#c0734a" /></g><Leafy cx={1480} cy={110} rx={70} ry={42} n={90} seed={7} tones={['#4f7a3a', '#62903f', '#3d6430']} size={[10, 17]} /><Leafy cx={1440} cy={300} rx={30} ry={170} n={120} seed={8} tones={['#4f7a3a', '#62903f', '#3d6430']} size={[9, 15]} /></g>
      <g><path d="M1170 400 q-14 -22 0 -52 h26 q14 30 0 52z" fill="#c9a060" stroke="#7a5a28" /><path d="M1176 346 q-6 -10 6 -14" stroke="#7a5a28" strokeWidth="4" fill="none" /></g>
      {/* brass lamp */}
      <g>
        <path d="M30 810 q-20 -90 70 -300 q120 -140 230 -130" stroke="#8a6a2c" strokeWidth="11" fill="none" />
        <path d="M300 384 q70 -34 150 -10 q4 50 -10 70 q-90 8 -140 -14z" fill="#8a6a2c" stroke="#4a3814" strokeWidth="2.4" /><path d="M300 384 q70 -34 150 -10 q4 14 2 28 q-80 -4 -152 -2z" fill="#c9a94a" opacity="0.7" />
        <ellipse cx="62" cy="812" rx="38" ry="12" fill="#8a6a2c" />
        <ellipse cx="400" cy="460" rx="180" ry="110" fill="url(#g-glow)" opacity="0.4" />
      </g>
      {/* olive pot on the sill */}
      <g><g filter="url(#f-clay)"><path d="M178 780 h-62 l8 -86 h46z" fill="#c0734a" /></g><Leafy cx={150} cy={620} rx={64} ry={56} n={90} seed={9} tones={OLIVE} size={[6, 12]} /></g>
      {/* desk */}
      <path d="M0 705 H1600 V1000 H0Z" fill="#7a4a22" />
      <g filter="url(#f-wood)"><path d="M0 705 H1600 V1000 H0Z" fill="#8a5a2c" /></g>
      <path d="M0 705 H1600 V1000 H0Z" fill="url(#g-wood-shade)" opacity="0.35" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${725 + i * 34} H1600`} stroke="#4a2810" strokeWidth="1.6" opacity="0.55" />)}
      <rect y="698" width="1600" height="14" fill="#c48a4a" opacity="0.7" />
      <path d="M40 760 L520 730 L420 860 L60 880Z" fill="#fff1c4" opacity="0.5" filter="url(#f-blur10)" />
      <rect y="984" width="1600" height="16" fill="#2a1608" opacity="0.7" />
      {/* notebook at right edge */}
      <path d="M2030 0" />
      <g><path d="M1500 770 L1585 760 L1590 790 L1503 798Z" fill="#4a3426" stroke="#1d1209" strokeWidth="2" /><path d="M1504 772 L1583 764 L1585 772 L1505 780Z" fill="#e8d7b8" /></g>
      <Finish />
    </Svg>
  );
}

/* ======================================================================= GARDEN */
export function GardenScene() {
  const r = rng(77);
  return (
    <Svg>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fa8dc" /><stop offset="1" stopColor="#cfe3ee" /></linearGradient>
        <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7e9a3c" /><stop offset="1" stopColor="#4f7a22" /></linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)" />
      <ellipse cx="1000" cy="200" rx="200" ry="30" fill="#fff" opacity="0.6" filter="url(#f-blur10)" />
      {/* hills */}
      <path d="M640 330 Q820 230 1060 240 Q1300 250 1400 330 V470 H640Z" fill="#3f6a3a" />
      <g filter="url(#f-leaf)">{Array.from({ length: 260 }, (_, i) => <ellipse key={i} cx={650 + r() * 760} cy={250 + r() * 200} rx={6 + r() * 12} ry={4 + r() * 8} fill={['#2f5a2e', '#3f6a3a', '#4f7a40', '#5f8a4a'][i % 4]} />)}</g>
      <rect x="280" y="400" width="400" height="70" fill="#c9b070" opacity="0.7" />
      {/* meadow behind wall */}
      <rect x="0" y="420" width="1600" height="580" fill="url(#gr)" />
      {/* dry stone wall */}
      <Masonry x={860} y={410} w={740} h={170} opts={{ seed: 81, course: 22, length: 44, ...STONE }} />
      <Masonry x={470} y={460} w={200} h={100} opts={{ seed: 82, course: 22, length: 40, ...STONE }} />
      {/* steps */}
      {[0, 1, 2].map((i) => <g key={i}><rect x={660 + i * -6} y={505 + i * 20} width={190 + i * 12} height="22" fill="#d8c7a0" stroke="#8f7248" /><rect x={660 - i * 6} y={525 + i * 20} width={190 + i * 12} height="6" fill="#8f7248" opacity="0.5" /></g>)}
      {/* terracotta pot on steps */}
      <g><g filter="url(#f-clay)"><path d="M792 550 h54 l-7 -40 h-40z" fill="#c0734a" /></g><Leafy cx={820} cy={485} rx={50} ry={34} n={90} seed={14} tones={['#5f8a3a', '#78a048', '#4a7430']} size={[8, 14]} /></g>
      {/* shrubs along the wall */}
      {[[900, 540, 90, 60], [1070, 545, 80, 55], [1180, 560, 100, 62], [1480, 540, 120, 70], [1010, 500, 120, 80], [1250, 470, 140, 90]].map(([cx, cy, rx, ry], i) => <Leafy key={i} cx={cx} cy={cy} rx={rx} ry={ry} n={140} seed={30 + i} tones={['#5f8a3a', '#78a048', '#3f6a30', '#8cae58', '#6f9a44']} size={[9, 16]} />)}
      <Leafy cx={1360} cy={330} rx={120} ry={170} n={260} seed={51} tones={['#6f9a44', '#8cae58', '#4f7a3a', '#a2c068']} size={[8, 15]} />
      <path d="M1320 520 q10 -120 40 -180" stroke="#6f5a3a" strokeWidth="10" fill="none" />
      {/* ground: grass lit + path */}
      <path d="M0 600 H1600 V1000 H0Z" fill="#b89c6a" opacity="0" />
      <path d="M0 600 H690 L500 1000 H0Z" fill="#c8ac80" />
      <g filter="url(#f-plaster)" opacity="0.5"><path d="M0 600 H690 L500 1000 H0Z" fill="#e0c898" /></g>
      <path d="M690 592 H870 L1100 1000 H500Z" fill="#a89468" />
      <g filter="url(#f-stone)">
        {Array.from({ length: 13 }, (_, i) => {
          const t = i / 13, t2 = (i + 1) / 13;
          const xl = (u: number) => 690 - u * 190, xr = (u: number) => 870 + u * 230, yy = (u: number) => 592 + u * 408;
          const n = 2 + (i > 6 ? 1 : 0);
          return Array.from({ length: n }, (_, k) => {
            const f0 = k / n, f1 = (k + 1) / n;
            const x0 = xl(t) + (xr(t) - xl(t)) * f0 + 3, x1 = xl(t) + (xr(t) - xl(t)) * f1 - 3;
            const y0 = yy(t) + 3, y1 = yy(t2) - 3;
            const j = (m: number) => (rng(i * 7 + k * 3 + m)() - 0.5) * 12;
            return <path key={`${i}${k}`} d={`M${x0 + j(1)} ${y0 + j(2)} L${x1 + j(3)} ${y0 + j(4)} L${x1 + j(5) + (xr(t2) - xr(t)) * 0.1} ${y1 + j(6)} L${x0 + j(7) - 6} ${y1 + j(8)}Z`} fill={['#e2d2ac', '#d8c7a0', '#ccb88a', '#e8dab6'][(i + k) % 4]} stroke="#7a6640" strokeWidth="3" />;
          });
        })}
      </g>
      <path d="M1000 600 Q1300 580 1600 600 V1000 H1060 Q1040 800 1000 600Z" fill="url(#gr)" />
      <g filter="url(#f-leaf)" opacity="0.9">{Array.from({ length: 160 }, (_, i) => <path key={i} d={`M${1020 + r() * 580} ${620 + r() * 380} l${(r() - 0.5) * 12} -${12 + r() * 16}`} stroke={['#9ab84a', '#6f9a32', '#b2cc5a'][i % 3]} strokeWidth="3" />)}</g>
      <path d="M1000 640 Q1400 620 1600 700 V1000 H1060Z" fill="#fff6b0" opacity="0.14" filter="url(#f-blur24)" />
      <ellipse cx="1170" cy="940" rx="260" ry="30" fill="#1f4010" opacity="0.2" filter="url(#f-blur10)" />
      {/* wooden table */}
      <g>
        <ellipse cx="1290" cy="660" rx="110" ry="14" fill="#1f4010" opacity="0.35" filter="url(#f-blur4)" />
        <g stroke="#7a5a2c" strokeWidth="7"><path d="M1270 618 L1230 660" /><path d="M1340 618 L1390 668" /><path d="M1260 618 L1300 668" /><path d="M1360 618 L1320 662" /></g>
        <g filter="url(#f-wood)"><ellipse cx="1310" cy="528" rx="112" ry="24" fill="#b8905a" /></g>
        <ellipse cx="1310" cy="520" rx="112" ry="22" fill="#d2ad76" stroke="#7a5a2c" strokeWidth="2" /><path d="M1210 520 H1410 M1260 502 V540 M1310 498 V542 M1360 502 V540" stroke="#8a6a3a" strokeWidth="2" opacity="0.6" />
      </g>
      {/* ball */}
      <g><ellipse cx="1360" cy="770" rx="40" ry="10" fill="#1f4010" opacity="0.4" filter="url(#f-blur4)" /><circle cx="1360" cy="740" r="35" fill="#fff" stroke="#222" strokeWidth="2" /><path d="M1360 718 l17 12 l-7 20 h-20 l-7 -20z" fill="#222" /><path d="M1343 730 l-18 -2 M1377 730 l18 -2 M1350 750 l-8 16 M1370 750 l8 16" stroke="#222" strokeWidth="2.4" /><circle cx="1347" cy="728" r="9" fill="#222" opacity="0.8" /></g>
      {/* left olive */}
      <g>
        <ellipse cx="170" cy="840" rx="280" ry="46" fill="#3a2a10" opacity="0.35" filter="url(#f-blur10)" />
        <g filter="url(#f-wood)"><path d="M10 760 C 40 640 -10 520 60 360 C 90 250 70 170 130 70 L250 100 C 220 190 220 260 190 370 C 160 480 230 620 270 790 L190 840 C 120 810 70 790 10 760Z" fill="#8a7a62" /></g>
        <path d="M10 760 C 40 640 -10 520 60 360 C 90 250 70 170 130 70 L250 100 C 220 190 220 260 190 370 C 160 480 230 620 270 790 L190 840 C 120 810 70 790 10 760Z" fill="url(#g-wood-shade)" opacity="0.55" />
        <g stroke="#3a2f20" strokeWidth="3" fill="none" opacity="0.7">{[[60, 300, 80, 620], [110, 200, 140, 560], [160, 320, 200, 700], [40, 520, 70, 740]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} q30 ${(d - b) / 2} ${c - a} ${d - b}`} />)}</g>
        <g stroke="#7a6a52" strokeWidth="46" strokeLinecap="round" fill="none"><path d="M140 160 C 260 120 380 90 520 40" /><path d="M120 250 C 200 200 330 180 440 170" strokeWidth="34" /><path d="M200 120 C 300 20 420 -10 560 -20" strokeWidth="30" /></g>
        <Leafy cx={330} cy={150} rx={360} ry={150} n={900} seed={91} tones={OLIVE} size={[9, 17]} />
        <Leafy cx={230} cy={270} rx={170} ry={90} n={300} seed={92} tones={OLIVE} size={[8, 14]} />
      </g>
      {/* stone bench */}
      <g>
        <ellipse cx="330" cy="660" rx="170" ry="16" fill="#3a2a10" opacity="0.4" filter="url(#f-blur4)" />
        <rect x="200" y="590" width="320" height="42" fill="#cdb98c" stroke="#8f7248" strokeWidth="2.4" /><rect x="200" y="590" width="320" height="42" fill="url(#g-stone-shade)" />
        <rect x="224" y="632" width="64" height="68" fill="#c0ab7c" stroke="#8f7248" strokeWidth="2.4" /><rect x="436" y="632" width="64" height="68" fill="#b9a374" stroke="#8f7248" strokeWidth="2.4" />
      </g>
      {/* lavender and shrubs left */}
      <Leafy cx={400} cy={540} rx={130} ry={80} n={220} seed={61} tones={['#7a8a5a', '#8a9a68', '#6a7a4c', '#a3ae82']} size={[7, 13]} />
      <Leafy cx={610} cy={590} rx={80} ry={56} n={130} seed={62} tones={['#8a9a78', '#9aaa86', '#7a8a68']} size={[7, 12]} />
      <Leafy cx={900} cy={625} rx={110} ry={40} n={110} seed={63} tones={['#8a9a78', '#9aaa86', '#7a8a68']} size={[7, 12]} />
      {Array.from({ length: 70 }, (_, i) => { const x0 = 20 + r() * 300, y0 = 780 + r() * 220; return <g key={i}><path d={`M${x0} ${y0} q${(r() - 0.5) * 20} -${60 + r() * 50} ${(r() - 0.5) * 24} -${120 + r() * 60}`} stroke="#5f7a40" strokeWidth="2.4" fill="none" /><ellipse cx={x0 + (r() - 0.5) * 24} cy={y0 - 130 - r() * 40} rx="5" ry="16" fill={['#8e7ab5', '#7d69a8', '#a392c4'][i % 3]} /></g>; })}
      <rect x="0" y="880" width="300" height="120" fill="#6a5a8a" opacity="0.18" filter="url(#f-blur24)" />
      <rect width="1600" height="1000" fill="#ffd890" opacity="0.18" style={{ mixBlendMode: 'multiply' }} />
      <rect width="1600" height="1000" filter="url(#f-grain)" opacity="0.5" />
    </Svg>
  );
}
