/**
 * Exterior de la masia — il·lustració arquitectònica per capes (viewBox 1600×1000).
 * La porta (fulles de fusta) es construeix en HTML/CSS a sobre per poder obrir-la en 3D.
 * Obertura de la porta: x 715–885, arc amb centre (800, 640) i radi 85, terra a y = 800.
 */
import { memo } from 'react';
import { rng, stoneCourses } from './util';

const VB = '0 0 1600 1000';
const svgProps = { viewBox: VB, preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true, focusable: false } as const;

export const DOOR = { cx: 800, springY: 640, r: 85, bottom: 800 };

export const SkyLayer = memo(function SkyLayer() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ext-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9dccb" />
          <stop offset="0.45" stopColor="#ece2c8" />
          <stop offset="0.7" stopColor="#f3e1bb" />
        </linearGradient>
        <radialGradient id="ext-sun" cx="0.2" cy="0.22" r="0.5">
          <stop offset="0" stopColor="#fff4d8" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#f7e3b4" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f7e3b4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#ext-sky)" />
      <rect className="sun-breath" width="1600" height="1000" fill="url(#ext-sun)" />
      <g fill="#fbf4e4" opacity="0.55">
        <ellipse cx="1180" cy="150" rx="190" ry="14" />
        <ellipse cx="1260" cy="172" rx="120" ry="9" />
        <ellipse cx="520" cy="110" rx="150" ry="10" />
      </g>
    </svg>
  );
});

export const HillsLayer = memo(function HillsLayer() {
  const r = rng(7);
  const cypresses = Array.from({ length: 9 }, (_, i) => ({ x: 120 + i * 170 + r() * 60, h: 30 + r() * 30 }));
  return (
    <svg {...svgProps}>
      <path d="M0 610 C 160 560 260 585 380 560 S 620 520 760 548 S 1010 590 1150 552 S 1420 520 1600 566 L1600 1000 L0 1000Z" fill="#b8b79c" />
      <path d="M0 660 C 220 625 380 650 560 630 S 900 610 1080 640 S 1400 655 1600 628 L1600 1000 L0 1000Z" fill="#9fa283" />
      {cypresses.map((c, i) => (
        <path key={i} d={`M${c.x} ${655 - c.h} q 6 ${c.h * 0.5} 6 ${c.h} h -12 q 0 ${-c.h * 0.5} 6 ${-c.h}z`} fill="#6f7656" opacity="0.8" />
      ))}
      <path d="M0 720 C 300 690 520 705 800 700 S 1300 690 1600 712 L1600 1000 L0 1000Z" fill="#b9ad84" />
    </svg>
  );
});

function Voussoirs() {
  const { cx, springY, r } = DOOR;
  const outer = r + 52;
  const n = 15;
  const parts = [];
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI - (i / n) * Math.PI;
    const a1 = Math.PI - ((i + 1) / n) * Math.PI;
    const gap = 0.012;
    const p = (a: number, rad: number) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(springY - Math.sin(a) * rad).toFixed(1)}`;
    const key = i === Math.floor(n / 2);
    const o = key ? outer + 10 : outer;
    parts.push(
      <path key={i} d={`M${p(a0 - gap, r)} L${p(a0 - gap, o)} L${p(a1 + gap, o)} L${p(a1 + gap, r)}Z`}
        fill={key ? '#d8cbb1' : i % 2 ? '#cdbfa2' : '#d4c6a9'} stroke="#9c8a6c" strokeWidth="1.2" />,
    );
  }
  return <g>{parts}</g>;
}

function Window({ x, y, w, h, shutters = true, bars = false }: { x: number; y: number; w: number; h: number; shutters?: boolean; bars?: boolean }) {
  return (
    <g>
      <rect x={x - 9} y={y - 9} width={w + 18} height={h + 18} fill="#d9ccb0" stroke="#9c8a6c" strokeWidth="1.2" />
      <rect x={x - 12} y={y + h + 6} width={w + 24} height="9" fill="#cbbc9d" stroke="#9c8a6c" strokeWidth="1" />
      <rect x={x} y={y} width={w} height={h} fill="#3d3328" />
      {shutters ? (
        <g fill="#7a5a43" stroke="#4e3a2b" strokeWidth="1">
          <rect x={x + 2} y={y + 2} width={w / 2 - 3} height={h - 4} />
          <rect x={x + w / 2 + 1} y={y + 2} width={w / 2 - 3} height={h - 4} />
          {Array.from({ length: Math.floor(h / 9) }, (_, i) => (
            <line key={i} x1={x + 3} x2={x + w - 3} y1={y + 6 + i * 9} y2={y + 6 + i * 9} stroke="#5e4533" strokeWidth="1" />
          ))}
        </g>
      ) : null}
      {bars ? (
        <g stroke="#2b2620" strokeWidth="2.2">
          {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={x + w * f} x2={x + w * f} y1={y} y2={y + h} />)}
          <line x1={x} x2={x + w} y1={y + h / 2} y2={y + h / 2} />
        </g>
      ) : null}
    </g>
  );
}

function Sundial() {
  const cx = 800, top = 286, s = 58;
  const lines = Array.from({ length: 11 }, (_, i) => {
    const a = (Math.PI * (i + 1)) / 12;
    return <line key={i} x1={cx} y1={top + 8} x2={cx - Math.cos(a) * 44} y2={top + 8 + Math.sin(a) * 44} stroke="#7e6a52" strokeWidth="0.9" />;
  });
  return (
    <g>
      <rect x={cx - s / 2} y={top} width={s} height={s} fill="#efe6d3" stroke="#a0896a" strokeWidth="1.2" />
      <rect x={cx - s / 2 + 3} y={top + 3} width={s - 6} height={s - 6} fill="none" stroke="#b88a5c" strokeWidth="0.8" />
      {lines}
      <line x1={cx} y1={top + 8} x2={cx + 4} y2={top + 30} stroke="#3e3428" strokeWidth="2" />
      <circle cx={cx} cy={top + 8} r="2.2" fill="#3e3428" />
    </g>
  );
}

export const HouseLayer = memo(function HouseLayer() {
  const stones = stoneCourses(420, 230, 760, 580, 42);
  const tile = rng(3);
  // Contorn de la façana: cos central amb carener + dos cossos laterals
  const facade = 'M430 420 L590 400 L590 372 L800 252 L1010 372 L1010 400 L1170 420 L1170 800 L430 800 Z';
  const roofC = 'M548 382 L800 236 L1052 382 L1040 392 L800 254 L560 392Z';
  return (
    <svg {...svgProps}>
      <defs>
        <clipPath id="ext-facade"><path d={facade} /></clipPath>
        <filter id="ext-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <linearGradient id="ext-eave-shadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3026" stopOpacity="0.45" />
          <stop offset="1" stopColor="#3b3026" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ext-side-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f281f" stopOpacity="0" />
          <stop offset="1" stopColor="#2f281f" stopOpacity="0.28" />
        </linearGradient>
        <radialGradient id="ext-door-depth" cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor="#1f1913" stopOpacity="0" />
          <stop offset="1" stopColor="#1f1913" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id="ext-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c2b388" />
          <stop offset="1" stopColor="#a99b70" />
        </linearGradient>
      </defs>

      {/* Terra */}
      <rect x="0" y="780" width="1600" height="220" fill="url(#ext-ground)" />

      {/* Ombra projectada de la casa */}
      <path d="M1170 800 L1330 800 L1250 760 L1170 740Z" fill="#5b4f3a" opacity="0.25" />

      {/* Façana de pedra */}
      <g clipPath="url(#ext-facade)">
        <rect x="420" y="230" width="760" height="580" fill="#b9a787" />
        {stones.map((s, i) => <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} fill={s.fill} />)}
        {/* Arrebossat de calç desgastat al cos central */}
        <path d="M600 370 L800 262 L1000 370 L1000 560 C 960 590 930 548 900 575 C 870 600 870 540 840 548 L760 548 C 730 540 720 600 690 578 C 660 556 640 600 600 572Z" fill="#e9dfcb" opacity="0.5" />
        <rect x="420" y="230" width="760" height="580" filter="url(#ext-grain)" opacity="0.5" />
        {/* Ombres sota el ràfec */}
        <path d="M590 392 L800 272 L1010 392 L1010 440 L800 320 L590 440Z" fill="url(#ext-eave-shadow)" opacity="0.6" />
        <rect x="430" y="418" width="160" height="40" fill="url(#ext-eave-shadow)" />
        <rect x="1010" y="418" width="160" height="40" fill="url(#ext-eave-shadow)" />
        <rect x="1010" y="400" width="160" height="400" fill="url(#ext-side-shade)" />
      </g>

      {/* Cantoneres */}
      {(['left', 'right'] as const).map((side) => (
        <g key={side} fill="#d6c8ab" stroke="#9c8a6c" strokeWidth="1">
          {Array.from({ length: 9 }, (_, i) => {
            const w = i % 2 ? 24 : 38;
            return <rect key={i} x={side === 'left' ? 430 : 1170 - w} y={432 + i * 41} width={w} height="38" />;
          })}
        </g>
      ))}

      {/* Teulades laterals (vessant únic) */}
      <path d="M408 430 L596 402 L596 414 L412 442Z" fill="#7d4f3a" />
      <path d="M410 432 L594 404 L594 396 L420 418Z" fill="#9c6a52" />
      <path d="M1192 430 L1004 402 L1004 414 L1188 442Z" fill="#7d4f3a" />
      <path d="M1190 432 L1006 404 L1006 396 L1180 418Z" fill="#9c6a52" />

      {/* Teulada central a dues aigües, amb teules àrabs */}
      <path d={roofC} fill="#9a6750" />
      <g stroke="#7a4b37" strokeWidth="1.3" opacity="0.85">
        {Array.from({ length: 22 }, (_, i) => {
          const f = (i + 0.5) / 22;
          const x = 560 + f * 480;
          const yTop = x < 800 ? 392 - (x - 560) * (138 / 240) : 392 - (1040 - x) * (138 / 240);
          return <line key={i} x1={x} y1={yTop + 2} x2={x + (x < 800 ? -6 : 6)} y2={yTop + 8 + tile() * 2} />;
        })}
      </g>
      <path d="M548 382 L800 236 L1052 382" fill="none" stroke="#6e4231" strokeWidth="6" strokeLinejoin="round" />
      <path d="M558 392 L800 252 L1042 392" fill="none" stroke="#c99a7c" strokeWidth="1.2" opacity="0.6" />

      <Sundial />

      {/* Finestres */}
      <Window x={770} y={398} w={60} h={86} />
      <g stroke="#2b2620" strokeWidth="2" fill="none">
        <path d="M756 500 h88 v-22 h-88z" />
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={762 + i * 11} x2={762 + i * 11} y1={480} y2={500} />)}
      </g>
      <rect x="752" y="500" width="96" height="7" fill="#c7b797" stroke="#9c8a6c" />
      <Window x={642} y={430} w={44} h={62} />
      <Window x={914} y={430} w={44} h={62} />
      <Window x={486} y={486} w={36} h={48} />
      <Window x={1078} y={486} w={36} h={48} />
      <Window x={630} y={650} w={34} h={42} shutters={false} bars />
      <Window x={936} y={650} w={34} h={42} shutters={false} bars />

      {/* Portal adovellat */}
      <path d={`M715 800 L715 640 A85 85 0 0 1 885 640 L885 800Z`} fill="#2a221b" />
      <Voussoirs />
      <rect x="700" y="640" width="15" height="160" fill="#d3c5a8" stroke="#9c8a6c" />
      <rect x="885" y="640" width="15" height="160" fill="#d3c5a8" stroke="#9c8a6c" />
      {/* Llindar i graó */}
      <path d="M690 800 L910 800 L922 814 L678 814Z" fill="#cbbc9d" stroke="#8e7c60" strokeWidth="1" />

      {/* Test de terrissa amb alfàbrega */}
      <g>
        <path d="M652 772 L688 772 L683 800 L657 800Z" fill="#a8603f" />
        <rect x="648" y="766" width="44" height="8" fill="#b56c49" />
        <g fill="#6c7a4c">
          {[-14, -6, 2, 10, 16].map((dx, i) => <ellipse key={i} cx={670 + dx} cy={756 - (i % 2) * 8} rx="9" ry="13" />)}
        </g>
      </g>
      {/* Banc de pedra */}
      <g>
        <rect x="944" y="772" width="110" height="10" fill="#d6c8ab" stroke="#8e7c60" />
        <rect x="952" y="782" width="12" height="18" fill="#bfae8f" />
        <rect x="1034" y="782" width="12" height="18" fill="#bfae8f" />
      </g>

      {/* Camí de llambordes cap a la porta */}
      <path d="M720 814 L880 814 L1060 1000 L540 1000Z" fill="#cdbf9f" />
      <g fill="#ddd0b2" stroke="#a7977a" strokeWidth="1">
        {Array.from({ length: 9 }, (_, row) => {
          const t0 = row / 9, t1 = (row + 1) / 9;
          const y0 = 814 + Math.pow(t0, 1.5) * 186, y1 = 814 + Math.pow(t1, 1.5) * 186;
          const lx0 = 720 - (t0 ** 1.5) * 180, rx0 = 880 + (t0 ** 1.5) * 180;
          const lx1 = 720 - (t1 ** 1.5) * 180, rx1 = 880 + (t1 ** 1.5) * 180;
          const cols = 3 + (row % 2);
          return Array.from({ length: cols }, (_, c) => {
            const a0 = c / cols + 0.02, a1 = (c + 1) / cols - 0.02;
            const P = (a: number, l: number, rr: number) => l + (rr - l) * a;
            return <path key={`${row}-${c}`} d={`M${P(a0, lx0, rx0)} ${y0 + 2} L${P(a1, lx0, rx0)} ${y0 + 2} L${P(a1, lx1, rx1)} ${y1 - 2} L${P(a0, lx1, rx1)} ${y1 - 2}Z`} />;
          });
        })}
      </g>
    </svg>
  );
});

function OliveTree({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  const r = rng(Math.round(x));
  const leaves = Array.from({ length: 90 }, () => ({
    cx: (r() - 0.5) * 320, cy: -190 - r() * 160 + Math.abs(r() - 0.5) * 70, rx: 16 + r() * 20, ry: 9 + r() * 10,
    c: ['#7f8763', '#8d9470', '#737b5b', '#a3a885', '#6a7253', '#b2b596'][Math.floor(r() * 6)],
  }));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-26 0 C -22 -60 -46 -90 -20 -140 C -6 -168 -40 -200 -30 -232 L -14 -230 C -18 -200 8 -176 0 -140 C 10 -170 40 -196 46 -230 L 60 -224 C 50 -190 26 -160 18 -130 C 10 -90 30 -50 26 0Z" fill="#6b5a46" />
      <path d="M-10 -20 C -6 -60 -20 -100 -4 -134" stroke="#4f4234" strokeWidth="3" fill="none" opacity="0.6" />
      <g className="sway">
        {leaves.map((l, i) => <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill={l.c} opacity="0.92" />)}
      </g>
    </g>
  );
}

function Cypress({ x, y, h, w }: { x: number; y: number; h: number; w: number }) {
  return (
    <g className="sway sway--slow" style={{ transformOrigin: `${x}px ${y}px` }}>
      <path d={`M${x} ${y - h} C ${x + w * 0.7} ${y - h * 0.7} ${x + w * 0.6} ${y - h * 0.2} ${x + w * 0.4} ${y} L ${x - w * 0.4} ${y} C ${x - w * 0.6} ${y - h * 0.2} ${x - w * 0.7} ${y - h * 0.7} ${x} ${y - h}Z`} fill="#4f5a3c" />
      <path d={`M${x + 4} ${y - h * 0.9} C ${x + w * 0.5} ${y - h * 0.6} ${x + w * 0.45} ${y - h * 0.2} ${x + w * 0.3} ${y}`} stroke="#3b4530" strokeWidth="4" fill="none" />
    </g>
  );
}

function FlowerStem({ x, y, h, lean, c }: { x: number; y: number; h: number; lean: number; c: string }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x + lean} y2={y - h} stroke="#6f7856" strokeWidth="1.6" />
      <line x1={x + lean * 0.7} y1={y - h * 0.55} x2={x + lean} y2={y - h - 4} stroke={c} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Shrub({ x, y, c, flower }: { x: number; y: number; c: string; flower?: string }) {
  const r = rng(Math.round(x * 3 + y));
  return (
    <g className="sway sway--small" style={{ transformOrigin: `${x}px ${y}px` }}>
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={i} cx={x + (r() - 0.5) * 70} cy={y - 10 - r() * 26} rx={14 + r() * 12} ry={10 + r() * 8} fill={c} />
      ))}
      {flower ? Array.from({ length: 14 }, (_, i) => (
        <FlowerStem key={`f${i}`} x={x + (r() - 0.5) * 64} y={y - 18 - r() * 16} h={18 + r() * 16} lean={(r() - 0.5) * 8} c={flower} />
      )) : null}
    </g>
  );
}

export const ForegroundLayer = memo(function ForegroundLayer() {
  return (
    <svg {...svgProps}>
      <Cypress x={1300} y={800} h={360} w={52} />
      <Cypress x={1372} y={806} h={300} w={46} />
      <OliveTree x={250} y={850} s={1.15} />
      <Shrub x={610} y={830} c="#7d8662" flower="#8e83a6" />
      <Shrub x={1000} y={830} c="#7a835e" flower="#8e83a6" />
      <Shrub x={470} y={905} c="#6f7856" />
      <Shrub x={1160} y={920} c="#6f7856" flower="#a495b5" />
      {/* Herba en primer pla */}
      <g stroke="#7e7a4f" strokeWidth="3" strokeLinecap="round" className="sway sway--small" style={{ transformOrigin: '50% 100%' }}>
        {Array.from({ length: 60 }, (_, i) => {
          const r = rng(i + 11);
          const x = i < 30 ? i * 14 + r() * 8 : 1180 + (i - 30) * 14 + r() * 8;
          return <line key={i} x1={x} y1={1000} x2={x + (r() - 0.5) * 24} y2={960 - r() * 50} />;
        })}
      </g>
    </svg>
  );
});

/** Interior entrevist rere la porta (rebedor il·luminat). */
export function DoorInterior() {
  return (
    <svg viewBox="0 0 170 245" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="int-glow" cx="0.5" cy="0.45" r="0.7">
          <stop offset="0" stopColor="#fff1cf" />
          <stop offset="0.6" stopColor="#e6c99a" />
          <stop offset="1" stopColor="#8a6a4a" />
        </radialGradient>
      </defs>
      <rect width="170" height="245" fill="url(#int-glow)" />
      <path d="M0 200 L170 200 L170 245 L0 245Z" fill="#b0704f" />
      <g stroke="#94593d" strokeWidth="1">
        <line x1="0" y1="215" x2="170" y2="215" /><line x1="0" y1="232" x2="170" y2="232" />
        <line x1="60" y1="200" x2="40" y2="245" /><line x1="110" y1="200" x2="130" y2="245" />
      </g>
      <rect x="0" y="62" width="170" height="9" fill="#5a4230" />
      <rect x="0" y="100" width="170" height="11" fill="#5a4230" />
      <path d="M62 200 L62 132 A23 23 0 0 1 108 132 L108 200Z" fill="#7c5a40" opacity="0.7" />
    </svg>
  );
}
