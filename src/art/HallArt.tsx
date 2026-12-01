/**
 * Rebedor de la masia (viewBox 1600×1000), vista frontal. Baked to WebP by scripts/bake-art.mjs.
 * Tres accessos: esquerra = habitació, centre = despatx, dreta = jardí.
 */
import type { ReactElement } from 'react';
import { MaterialDefs, Nail } from './materials';
import { rng } from './util';

export const HALL_DOORS = {
  habitacio: [[196, 440], [364, 440], [364, 806], [196, 806]],
  despatx: [[690, 474], [910, 474], [910, 806], [690, 806]],
  jardi: [[1236, 440], [1404, 440], [1404, 806], [1236, 806]],
} as const;

const FLOOR_Y = 806;

function Beam({ x, y, w, h, seed }: { x: number; y: number; w: number; h: number; seed: number }) {
  return (
    <g>
      <g filter="url(#f-wood)"><rect x={x} y={y} width={w} height={h} fill="#5b4130" /></g>
      <rect x={x} y={y} width={w} height={h} fill="url(#g-down-shadow)" opacity="0.55" />
      <rect x={x} y={y} width={w} height="3" fill="#d2a875" opacity="0.25" />
      {Array.from({ length: Math.floor(w / 90) }, (_, i) => <line key={i} x1={x + 20 + i * 90 + (seed % 7)} y1={y + 6} x2={x + 60 + i * 90} y2={y + 6} stroke="#2c1d12" strokeWidth="1.2" opacity="0.45" />)}
    </g>
  );
}

function Frame({ x, y, w, h, kind, seed }: { x: number; y: number; w: number; h: number; kind: 'land' | 'portrait' | 'abstract'; seed: number }) {
  const r = rng(seed);
  return (
    <g>
      <rect x={x + 4} y={y + 8} width={w} height={h} fill="#1a120a" opacity="0.4" filter="url(#f-blur4)" />
      <rect x={x} y={y} width={w} height={h} fill="#6d4a2c" />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#b58c4f" strokeWidth="2" />
      <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} fill="#efe6d1" />
      <svg x={x + 12} y={y + 12} width={w - 24} height={h - 24} viewBox="0 0 100 100" preserveAspectRatio="none">
        {kind === 'land' ? (
          <g><rect width="100" height="100" fill="#c9d6d8" /><rect y="55" width="100" height="45" fill="#a7a169" /><path d="M0 58 C 25 40 45 62 70 44 S 100 52 100 52 V70 H0Z" fill="#7f8a62" /><circle cx="76" cy="26" r="9" fill="#f1d18c" /><rect x="22" y="48" width="18" height="14" fill="#d9c9a4" /><path d="M20 48 L31 40 L42 48Z" fill="#a85a38" /></g>
        ) : kind === 'portrait' ? (
          <g><rect width="100" height="100" fill="#8c6b4f" /><ellipse cx="50" cy="42" rx="17" ry="21" fill="#e2bf9e" /><path d="M20 100 C 22 66 78 66 80 100Z" fill="#2f3b4a" /><path d="M33 34 C 36 16 66 16 68 34 C 60 26 42 26 33 34Z" fill="#3a2a1d" /></g>
        ) : (
          <g><rect width="100" height="100" fill="#e8dcc0" />{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={15 + r() * 70} cy={15 + r() * 70} r={8 + r() * 16} fill={['#b8553a', '#3f5a6e', '#d7a43c', '#5e7b40'][i % 4]} opacity="0.85" />)}</g>
        )}
      </svg>
      <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} fill="none" stroke="#7a6a52" strokeWidth="1" />
      <path d={`M${x + 12} ${y + 12} h${(w - 24) * 0.6} L${x + 12} ${y + 12 + (h - 24) * 0.5}Z`} fill="#fff" opacity="0.14" />
    </g>
  );
}

function Sconce({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 6} rx="110" ry="130" fill="url(#g-glow)" opacity="0.8" />
      <path d={`M${x - 3} ${y + 34} h6 l-1 -26 h-4z`} fill="#2a2420" />
      <path d={`M${x - 16} ${y + 8} q16 -12 32 0`} fill="none" stroke="#2a2420" strokeWidth="3.4" strokeLinecap="round" />
      <path d={`M${x - 11} ${y + 8} h22 l-4 -26 h-14z`} fill="#ffe6a8" stroke="#2a2420" strokeWidth="2" />
      <ellipse cx={x} cy={y - 6} rx="4" ry="8" fill="#fffbe8" />
      <path d={`M${x - 13} ${y - 18} h26 l-3 -7 h-20z`} fill="#2a2420" />
    </g>
  );
}

function Plant({ x, y, s = 1, seed }: { x: number; y: number; s?: number; seed: number }) {
  const r = rng(seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="56" ry="8" fill="#150e08" opacity="0.5" filter="url(#f-blur4)" />
      {Array.from({ length: 16 }, (_, i) => {
        const a = -90 + (i - 7.5) * 11 + (r() - 0.5) * 8, len = 80 + r() * 80;
        const rad = (a * Math.PI) / 180, ex = Math.cos(rad) * len, ey = Math.sin(rad) * len - 70;
        return (
          <g key={i}>
            <path d={`M0 -60 Q ${ex * 0.4} ${ey * 0.4 - 40} ${ex} ${ey}`} stroke="#3f5a34" strokeWidth="3.4" fill="none" />
            {Array.from({ length: 9 }, (_, j) => {
              const t = 0.25 + j * 0.09, px = ex * t * 0.98, py = (ey + 60) * t - 60 + (ey * t * 0) - (1 - t) * 40 * 0;
              return <ellipse key={j} cx={px + (j % 2 ? 9 : -9)} cy={py - 20 * t} rx="26" ry="9" transform={`rotate(${a + (j % 2 ? 40 : -40)} ${px} ${py - 20 * t})`} fill={['#4f6a3b', '#5e7b40', '#3f5a34', '#6b8a47'][(i + j) % 4]} />;
            })}
          </g>
        );
      })}
      <g filter="url(#f-clay)"><path d="M-44 -80 h88 l-12 80 h-64z" fill="#b3643e" /><rect x="-50" y="-92" width="100" height="16" rx="3" fill="#c4764c" /></g>
      <path d="M-44 -80 h88 l-12 80 h-64z" fill="url(#g-wood-shade)" opacity="0.7" />
    </g>
  );
}

export function HallArt() {
  const r = rng(31);
  const Y = FLOOR_Y;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000">
      <MaterialDefs />
      <defs>
        <linearGradient id="wallg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6c7a6" /><stop offset="1" stopColor="#e3d6b8" />
        </linearGradient>
        <linearGradient id="floorg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d4f34" /><stop offset="1" stopColor="#b26a46" />
        </linearGradient>
        <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#1b1209" stopOpacity="0" /><stop offset="1" stopColor="#1b1209" stopOpacity="0.62" />
        </radialGradient>
        <linearGradient id="ray" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2c8" stopOpacity="0.55" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
        </linearGradient>
        <clipPath id="wallclip"><rect x="0" y="0" width="1600" height={Y} /></clipPath>
        <pattern id="tile" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#e8dcc0" />
          <path d="M20 4 L36 20 L20 36 L4 20Z" fill="#3f6a78" /><path d="M20 12 L28 20 L20 28 L12 20Z" fill="#e8dcc0" />
          <circle cx="20" cy="20" r="3" fill="#b8553a" /><rect width="40" height="40" fill="none" stroke="#bfae8c" strokeWidth="1" />
        </pattern>
      </defs>

      {/* back wall: lime plaster */}
      <rect width="1600" height={Y} fill="url(#wallg)" />
      <g clipPath="url(#wallclip)" filter="url(#f-plaster)"><rect width="1600" height={Y} fill="#d8c9a8" opacity="0.8" /></g>
      {/* stained patches */}
      {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={r() * 1600} cy={140 + r() * 500} rx={80 + r() * 160} ry={40 + r() * 90} fill={i % 2 ? '#b6a27a' : '#efe4c8'} opacity="0.26" filter="url(#f-blur24)" />)}

      {/* ceiling beams + planks */}
      <rect x="0" y="0" width="1600" height="150" fill="#6a4c36" />
      <g filter="url(#f-wood)"><rect x="0" y="0" width="1600" height="150" fill="#6a4c36" /></g>
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1="0" y1={10 + i * 11} x2="1600" y2={10 + i * 11} stroke="#2b1c11" strokeWidth="1.4" opacity="0.5" />)}
      {[160, 440, 720, 1000, 1280, 1560].map((x, i) => <Beam key={x} x={x - 22} y={0} w={44} h={152} seed={i} />)}
      <Beam x={0} y={140} w={1600} h={40} seed={3} />
      <rect x="0" y="180" width="1600" height="50" fill="url(#g-down-shadow)" opacity="0.7" />

      {/* hydraulic-tile dado with moulding */}
      <rect x="0" y="650" width="1600" height={Y - 650} fill="url(#tile)" />
      <rect x="0" y="650" width="1600" height={Y - 650} fill="url(#g-down-shadow)" opacity="0.18" />
      <g filter="url(#f-wood)"><rect x="0" y="640" width="1600" height="14" fill="#7c5a40" /></g>
      <rect x="0" y="640" width="1600" height="3" fill="#e0bd8a" opacity="0.5" />
      <rect x="0" y="654" width="1600" height="12" fill="url(#g-down-shadow)" opacity="0.5" />
      <g filter="url(#f-wood)"><rect x="0" y={Y - 26} width="1600" height="26" fill="#5b4130" /></g>
      <rect x="0" y={Y - 26} width="1600" height="3" fill="#d0a572" opacity="0.4" />

      {/* LEFT DOOR: bedroom — painted sage with glazed top */}
      <g>
        <rect x="180" y="424" width="200" height="390" fill="#2a2016" opacity="0.35" filter="url(#f-blur10)" />
        <g filter="url(#f-stone)"><rect x="180" y="424" width="200" height={Y - 424} fill="#d9ccb0" /></g>
        <rect x="180" y="424" width="200" height={Y - 424} fill="url(#g-stone-shade)" opacity="0.5" />
        <g filter="url(#f-wood)"><rect x="196" y="440" width="168" height={Y - 440} fill="#83906b" /></g>
        <rect x="196" y="440" width="168" height={Y - 440} fill="url(#g-wood-shade)" opacity="0.55" />
        <rect x="196" y="440" width="168" height={Y - 440} fill="none" stroke="#3c4430" strokeWidth="2.5" />
        {/* glazed upper */}
        <rect x="214" y="458" width="132" height="150" fill="#27323a" />
        <path d="M214 458 h80 L214 560Z" fill="#c4d6da" opacity="0.38" />
        <g stroke="#566043" strokeWidth="5"><line x1="280" y1="458" x2="280" y2="608" /><line x1="214" y1="508" x2="346" y2="508" /><line x1="214" y1="558" x2="346" y2="558" /></g>
        <rect x="214" y="458" width="132" height="150" fill="none" stroke="#566043" strokeWidth="6" />
        {/* lower raised panels */}
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={218 + i * 68} y="634" width="60" height="140" fill="#76835f" stroke="#3c4430" strokeWidth="2" />
            <rect x={224 + i * 68} y="640" width="48" height="128" fill="none" stroke="#a2ad88" strokeWidth="1.4" opacity="0.7" />
          </g>
        ))}
        <rect x="196" y="612" width="168" height="16" fill="#6d7a56" stroke="#3c4430" strokeWidth="1.5" />
        {/* brass handle + plate */}
        <rect x="334" y="640" width="14" height="46" rx="5" fill="#c9a24e" stroke="#7a5d22" strokeWidth="1.2" />
        <circle cx="341" cy="668" r="8" fill="#e5c777" stroke="#7a5d22" strokeWidth="1.2" /><circle cx="339" cy="665" r="2.6" fill="#fff3c8" />
        <path d="M200 460 v340" stroke="#fff" opacity="0.06" strokeWidth="6" />
        <rect x="180" y={Y - 6} width="200" height="10" fill="#8f836d" />
      </g>

      {/* CENTRE DOOR: office — arched dark oak with brass plate */}
      <g>
        <ellipse cx="800" cy="640" rx="200" ry="220" fill="#1a120a" opacity="0.4" filter="url(#f-blur24)" />
        {(() => {
          const cx = 800, sy = 540, rr = 110, n = 17, o = rr + 40;
          const P = (a: number, rad: number) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(sy - Math.sin(a) * rad).toFixed(1)}`;
          return (
            <g filter="url(#f-stone)">
              {Array.from({ length: n }, (_, i) => {
                const a0 = Math.PI - (i / n) * Math.PI, a1 = Math.PI - ((i + 1) / n) * Math.PI, g = 0.009;
                const d = `M${P(a0 - g, rr)} L${P(a0 - g, o + (i === 8 ? 10 : 0))} L${P(a1 + g, o + (i === 8 ? 10 : 0))} L${P(a1 + g, rr)}Z`;
                return <path key={i} d={d} fill={['#dccfb3', '#d3c5a7', '#e0d4ba', '#cbbd9e'][i % 4]} stroke="#7a6a52" strokeWidth="1.3" />;
              })}
              {Array.from({ length: 8 }, (_, i) => (
                <g key={i}>
                  <rect x={cx - rr - 40 + (i % 2) * 8} y={sy + i * 34} width={40 - (i % 2) * 8} height="33" fill={['#dccfb3', '#d3c5a7'][i % 2]} stroke="#7a6a52" strokeWidth="1.3" />
                  <rect x={cx + rr} y={sy + i * 34} width={40 - (i % 2) * 8} height="33" fill={['#d3c5a7', '#dccfb3'][i % 2]} stroke="#7a6a52" strokeWidth="1.3" />
                </g>
              ))}
            </g>
          );
        })()}
        <path d={`M690 ${Y} V540 A110 110 0 0 1 910 540 V${Y}Z`} fill="#4a3322" />
        <g filter="url(#f-wood)"><path d={`M690 ${Y} V540 A110 110 0 0 1 910 540 V${Y}Z`} fill="#4d3524" /></g>
        <clipPath id="odoor"><path d={`M690 ${Y} V540 A110 110 0 0 1 910 540 V${Y}Z`} /></clipPath>
        <g clipPath="url(#odoor)">
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={690 + i * 44 + 22} y1="430" x2={690 + i * 44 + 22} y2={Y} stroke="#1a0f08" strokeWidth="1.6" opacity="0.65" />)}
          {/* panels */}
          {[[712, 470, 76, 150], [812, 470, 76, 150], [712, 640, 76, 140], [812, 640, 76, 140]].map(([x, y, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} fill="#3d2819" stroke="#1a0f08" strokeWidth="2" />
              <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} fill="none" stroke="#7b5a40" strokeWidth="1.3" opacity="0.8" />
            </g>
          ))}
          <rect x="690" y="430" width="220" height={Y - 430} fill="url(#g-wood-shade)" opacity="0.5" />
          <rect x="797" y="430" width="6" height={Y - 430} fill="#120a05" opacity="0.7" />
          {Array.from({ length: 5 }, (_, i) => <Nail key={i} cx={700} cy={500 + i * 70} r={2.4} />)}
          {Array.from({ length: 5 }, (_, i) => <Nail key={i} cx={900} cy={500 + i * 70} r={2.4} />)}
        </g>
        <path d={`M690 ${Y} V540 A110 110 0 0 1 910 540 V${Y}Z`} fill="none" stroke="#120a05" strokeWidth="3" />
        {/* brass nameplate + handles */}
        <rect x="778" y="396" width="44" height="14" rx="2" fill="#c9a24e" stroke="#7a5d22" strokeWidth="1" />
        <line x1="784" y1="403" x2="816" y2="403" stroke="#7a5d22" strokeWidth="1.2" />
        <circle cx="786" cy="646" r="7" fill="#e5c777" stroke="#7a5d22" strokeWidth="1.2" /><circle cx="814" cy="646" r="7" fill="#e5c777" stroke="#7a5d22" strokeWidth="1.2" />
        <rect x="783" y="652" width="6" height="40" rx="3" fill="#c9a24e" /><rect x="811" y="652" width="6" height="40" rx="3" fill="#c9a24e" />
        <path d={`M664 ${Y} H936 V${Y + 10} H664Z`} fill="#a79a80" />
      </g>

      {/* RIGHT DOOR: garden — glazed arched ironwork, garden seen through */}
      <g>
        <rect x="1220" y="424" width="200" height="390" fill="#2a2016" opacity="0.35" filter="url(#f-blur10)" />
        <g filter="url(#f-stone)"><rect x="1220" y="424" width="200" height={Y - 424} fill="#d9ccb0" /></g>
        <rect x="1220" y="424" width="200" height={Y - 424} fill="url(#g-stone-shade)" opacity="0.5" />
        <clipPath id="gdoor"><rect x="1236" y="440" width="168" height={Y - 440} rx="0" /></clipPath>
        <g clipPath="url(#gdoor)">
          <rect x="1236" y="440" width="168" height={Y - 440} fill="#cfe0dc" />
          <rect x="1236" y="600" width="168" height="206" fill="#9fae6a" />
          <path d="M1236 600 C 1280 560 1330 596 1404 566 V620 H1236Z" fill="#6f8a4a" />
          <circle cx="1340" cy="520" r="40" fill="#fff4cf" opacity="0.7" />
          <g filter="url(#f-leaf)"><ellipse cx="1290" cy="640" rx="34" ry="22" fill="#4f6a3b" /><ellipse cx="1370" cy="660" rx="40" ry="26" fill="#5e7b40" /></g>
        </g>
        {/* iron frame */}
        <g stroke="#1e1c19" fill="none">
          <rect x="1236" y="440" width="168" height={Y - 440} strokeWidth="9" />
          <line x1="1320" y1="440" x2="1320" y2={Y} strokeWidth="7" />
          {[520, 600, 680, 740].map((y) => <line key={y} x1="1236" y1={y} x2="1404" y2={y} strokeWidth="4" />)}
          <path d="M1250 440 q70 -26 140 0" strokeWidth="4" />
          {[1272, 1300, 1340, 1368].map((x) => <path key={x} d={`M${x} 440 q${x < 1320 ? -2 : 2} 30 0 60`} strokeWidth="2.6" />)}
        </g>
        <path d="M1236 440 h80 L1236 560Z" fill="#fff" opacity="0.16" />
        <rect x="1300" y="620" width="9" height="40" rx="4" fill="#1e1c19" /><rect x="1331" y="620" width="9" height="40" rx="4" fill="#1e1c19" />
        <rect x="1210" y={Y - 6} width="220" height="10" fill="#8f836d" />
      </g>

      {/* wall decor */}
      <Sconce x={560} y={410} />
      <Sconce x={1130} y={420} />
      <Sconce x={800} y={332} />
      <g>
        {/* gilded mirror between left and centre */}
        <rect x="474" y="512" width="150" height="196" rx="3" fill="#1a120a" opacity="0.35" filter="url(#f-blur4)" transform="translate(4 8)" />
        <path d="M474 710 V552 A75 52 0 0 1 624 552 V710Z" fill="#b58c4f" />
        <path d="M474 710 V552 A75 52 0 0 1 624 552 V710Z" fill="url(#g-wood-shade)" opacity="0.4" />
        <path d="M486 698 V554 A63 42 0 0 1 612 554 V698Z" fill="#a8b9bb" />
        <path d="M486 698 V554 A63 42 0 0 1 612 554 V698Z" fill="#5a6e72" opacity="0.5" />
        <path d="M492 690 L560 560 L580 560 L508 690Z" fill="#fff" opacity="0.22" />
        <path d="M530 690 L586 580 L596 580 L548 690Z" fill="#fff" opacity="0.12" />
      </g>
      <Frame x={980} y={496} w={92} h={74} kind="land" seed={1} />
      <Frame x={1086} y={528} w={72} h={90} kind="portrait" seed={2} />
      <Frame x={988} y={586} w={66} h={52} kind="abstract" seed={3} />
      {/* wrought-iron coat rack with a hat and scarf */}
      <g>
        <rect x="392" y="372" width="98" height="14" fill="#5b4130" />
        {[404, 428, 452, 476].map((x) => <g key={x}><path d={`M${x} 386 v12 q0 8 8 8`} stroke="#1e1c19" strokeWidth="3.4" fill="none" strokeLinecap="round" /><circle cx={x + 8} cy="406" r="3" fill="#1e1c19" /></g>)}
        <path d="M424 400 q-8 40 4 80 q10 6 16 0 q-2 -40 -4 -80z" fill="#a9553a" />
        <ellipse cx="478" cy="412" rx="17" ry="5" fill="#6a553a" /><path d="M464 412 q14 -22 28 0z" fill="#7b6446" />
      </g>

      {/* floor: terracotta tiles in perspective rows */}
      <rect x="0" y={Y} width="1600" height={1000 - Y} fill="url(#floorg)" />
      <g filter="url(#f-clay)" opacity="0.6"><rect x="0" y={Y} width="1600" height={1000 - Y} fill="#a45f3f" /></g>
      {(() => {
        const rows: ReactElement[] = [];
        let y = Y;
        let h = 12, k = 0;
        while (y < 1000) {
          rows.push(<line key={'h' + k} x1="0" y1={y} x2="1600" y2={y} stroke="#6a3822" strokeWidth={1 + k * 0.25} opacity="0.7" />);
          const tw = 46 + k * 18;
          for (let x = (k % 2) * tw * 0.5 - tw; x < 1600 + tw; x += tw) rows.push(<line key={`v${k}-${x}`} x1={x} y1={y} x2={x + (x - 800) * 0.05} y2={y + h} stroke="#6a3822" strokeWidth={1 + k * 0.2} opacity="0.55" />);
          y += h; h *= 1.28; k++;
        }
        return rows;
      })()}
      {/* sun patches from the unseen window */}
      <path d="M520 806 L720 806 L640 1000 L260 1000Z" fill="url(#ray)" opacity="0.55" />
      <path d="M580 806 L640 806 L540 1000 L430 1000Z" fill="#fff4d4" opacity="0.12" />
      {/* runner rug */}
      <g>
        <path d="M672 818 H928 L1040 1000 H560Z" fill="#8b2f2a" />
        <path d="M672 818 H928 L1040 1000 H560Z" fill="none" stroke="#e8d7a8" strokeWidth="4" />
        <path d="M690 828 H910 L1010 990 H590Z" fill="none" stroke="#e8d7a8" strokeWidth="1.6" opacity="0.8" />
        <g filter="url(#f-plaster)" opacity="0.5"><path d="M672 818 H928 L1040 1000 H560Z" fill="#c26a4a" /></g>
      </g>

      {/* console table + lamp, left of centre */}
      <g>
        <ellipse cx="540" cy={Y + 14} rx="130" ry="10" fill="#150e08" opacity="0.5" filter="url(#f-blur4)" />
        <g filter="url(#f-wood)"><rect x="430" y="722" width="220" height="14" fill="#6b4a33" /></g>
        <rect x="430" y="722" width="220" height="3" fill="#d0a572" opacity="0.4" />
        <g filter="url(#f-wood)">{[438, 626].map((x) => <rect key={x} x={x} y="736" width="12" height="76" fill="#5b4130" />)}</g>
        <rect x="440" y="752" width="200" height="8" fill="#5b4130" />
        {/* lamp */}
        <ellipse cx="480" cy="640" rx="80" ry="80" fill="url(#g-glow)" opacity="0.6" />
        <path d="M468 722 q-4 -30 12 -40 q16 10 12 40z" fill="#3f6a78" /><rect x="476" y="660" width="8" height="24" fill="#8f836d" />
        <path d="M458 662 h44 l-10 -34 h-24z" fill="#f6e2b2" stroke="#b58c4f" strokeWidth="1.5" /><ellipse cx="480" cy="640" rx="6" ry="10" fill="#fff8e0" opacity="0.8" />
        {/* books + bowl + vase with flowers */}
        <rect x="520" y="702" width="50" height="9" fill="#8b2f2a" /><rect x="524" y="693" width="44" height="9" fill="#3f5a34" /><rect x="528" y="685" width="38" height="8" fill="#c9a24e" />
        <path d="M596 722 q-12 -2 -10 -20 q10 -6 22 0 q2 18 -12 20z" fill="#e8dcc0" stroke="#8f7b5c" />
        {[-10, -3, 4, 11].map((d, i) => <g key={d}><path d={`M600 700 q${d} -24 ${d * 1.6} -44`} stroke="#4f6a3b" strokeWidth="2" fill="none" /><circle cx={600 + d * 1.6} cy={656 - (i % 2) * 8} r="7" fill={['#d9697a', '#f2ede0', '#e8c552', '#c24a3a'][i]} /></g>)}
      </g>

      {/* bench right of centre with cushions + boots */}
      <g>
        <ellipse cx="1090" cy={Y + 16} rx="150" ry="11" fill="#150e08" opacity="0.5" filter="url(#f-blur4)" />
        <g filter="url(#f-wood)"><rect x="980" y="728" width="220" height="22" rx="3" fill="#7b5a40" /></g>
        <rect x="980" y="728" width="220" height="3" fill="#d0a572" opacity="0.45" />
        <g filter="url(#f-wood)">{[990, 1180].map((x) => <rect key={x} x={x} y="750" width="14" height="62" fill="#5b4130" />)}</g>
        <rect x="1004" y="776" width="176" height="8" fill="#5b4130" />
        <path d="M1008 728 q10 -28 44 -22 q26 4 30 22z" fill="#3f6a78" /><path d="M1100 728 q14 -22 44 -16 q22 6 26 16z" fill="#c9a24e" />
        <path d="M1010 728 q10 -24 40 -20" stroke="#e8dcc0" strokeWidth="1.4" fill="none" opacity="0.6" />
        {/* boots */}
        <path d="M1000 808 v-22 h16 l4 14 h16 v8z" fill="#4a3322" /><path d="M1040 808 v-22 h16 l4 14 h16 v8z" fill="#4a3322" />
      </g>

      {/* plants + chest */}
      <Plant x={62} y={Y + 26} s={0.95} seed={3} />
      <Plant x={1540} y={Y + 30} s={1.0} seed={9} />

      {/* pendant lantern from the beam */}
      <g transform="translate(0 -46)">
        <line x1="800" y1="180" x2="800" y2="236" stroke="#1e1c19" strokeWidth="3" />
        <ellipse cx="800" cy="300" rx="190" ry="170" fill="url(#g-glow)" opacity="0.7" />
        <path d="M770 236 h60 l8 18 h-76z" fill="#1e1c19" />
        <path d="M776 254 h48 l-6 64 h-36z" fill="#ffe2a0" stroke="#1e1c19" strokeWidth="3" />
        <line x1="800" y1="254" x2="800" y2="318" stroke="#1e1c19" strokeWidth="1.5" />
        <ellipse cx="800" cy="288" rx="7" ry="16" fill="#fffbe8" />
        <path d="M772 318 h56 l-8 12 h-40z" fill="#1e1c19" />
      </g>

      {/* ambient occlusion at wall/floor + vignette + grain */}
      <rect x="0" y={Y - 14} width="1600" height="34" fill="url(#g-down-shadow)" opacity="0.55" />
      <rect width="1600" height="1000" fill="url(#vig)" />
      <rect width="1600" height="1000" filter="url(#f-grain)" opacity="0.8" />
    </svg>
  );
}
