/**
 * Rebedor de la masia (viewBox 1600×1000), perspectiva d'un punt de fuga a (800, 560).
 * Tres accessos: esquerra = habitació, fons = despatx, dreta = jardí.
 * Les zones de llum [data-glow] s'activen des del CSS en passar-hi per sobre.
 */
import { memo, type ReactElement } from 'react';
import { rng, stoneCourses } from './util';

export const HALL_DOORS = {
  habitacio: [[193, 447], [301, 463], [301, 860], [193, 910]],
  despatx: [[712, 520], [888, 520], [888, 800], [712, 800]],
  jardi: [[1307, 448], [1428, 428], [1428, 920], [1307, 864]],
} as const;

// Profunditat t (0 = davant, 1 = paret del fons)
const ceilY = (t: number) => 250 * t;
const floorY = (t: number) => 1000 - 200 * t;
const leftX = (t: number) => 430 * t;
const rightX = (t: number) => 1600 - 430 * t;

export const HallArt = memo(function HallArt() {
  const backStones = stoneCourses(430, 560, 740, 240, 9, 0.8);
  const tiles: ReactElement[] = [];
  // Rajoles de terra cuita: files segons profunditat, columnes cap al punt de fuga
  const rows = [0, 0.16, 0.31, 0.45, 0.57, 0.68, 0.78, 0.87, 0.94, 1];
  const r = rng(5);
  for (let i = 0; i < rows.length - 1; i++) {
    const t0 = rows[i], t1 = rows[i + 1];
    const cols = 12;
    for (let c = 0; c < cols; c++) {
      const a0 = c / cols, a1 = (c + 1) / cols;
      const x = (t: number, a: number) => leftX(t) + (rightX(t) - leftX(t)) * a;
      const tone = ['#b0704f', '#a8694a', '#b77a58', '#a46245', '#b3734f'][Math.floor(r() * 5)];
      tiles.push(
        <path key={`${i}-${c}`} d={`M${x(t0, a0)} ${floorY(t0)} L${x(t0, a1)} ${floorY(t0)} L${x(t1, a1)} ${floorY(t1)} L${x(t1, a0)} ${floorY(t1)}Z`} fill={tone} stroke="#8a5038" strokeWidth="1.2" />,
      );
    }
  }
  const beams = [0.12, 0.36, 0.58, 0.8];

  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hall-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9cdb8" />
          <stop offset="1" stopColor="#ece3d1" />
        </linearGradient>
        <linearGradient id="hall-right" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#e3d8c4" />
          <stop offset="1" stopColor="#efe7d6" />
        </linearGradient>
        <linearGradient id="hall-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cbbfa8" />
          <stop offset="1" stopColor="#e5dbc6" />
        </linearGradient>
        <radialGradient id="hall-vignette" cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.55" stopColor="#2a221a" stopOpacity="0" />
          <stop offset="1" stopColor="#2a221a" stopOpacity="0.45" />
        </radialGradient>
        <linearGradient id="hall-garden-spill" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#fff1cf" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff1cf" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hall-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3d6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="hall-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
        </radialGradient>
        <filter id="hall-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.18 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <clipPath id="hall-back"><rect x="430" y="250" width="740" height="550" /></clipPath>
      </defs>

      {/* Sostre amb bigues */}
      <path d="M0 0 H1600 L1170 250 H430Z" fill="url(#hall-ceil)" />
      {beams.map((t, i) => {
        const th = 26 * (1 - t * 0.7);
        return (
          <g key={i}>
            <path d={`M${leftX(t)} ${ceilY(t)} L${rightX(t)} ${ceilY(t)} L${rightX(t) - 6} ${ceilY(t) + th} L${leftX(t) + 6} ${ceilY(t) + th}Z`} fill="#5a4230" />
            <path d={`M${leftX(t)} ${ceilY(t) + th} L${rightX(t)} ${ceilY(t) + th}`} stroke="#3e2e22" strokeWidth="2" />
          </g>
        );
      })}
      {/* Llates entre bigues (cap al punt de fuga) */}
      <g stroke="#a48e70" strokeWidth="1.2" opacity="0.6">
        {Array.from({ length: 15 }, (_, i) => {
          const a = (i + 1) / 16;
          return <line key={i} x1={1600 * a} y1={0} x2={430 + 740 * a} y2={250} />;
        })}
      </g>

      {/* Parets laterals */}
      <path d="M0 0 L430 250 L430 800 L0 1000Z" fill="url(#hall-left)" />
      <path d="M1600 0 L1170 250 L1170 800 L1600 1000Z" fill="url(#hall-right)" />
      {/* Sòcol de pedra a les parets laterals */}
      <path d={`M0 ${floorY(0) - 150} L430 ${800 - 70} L430 800 L0 1000Z`} fill="#cbbb9c" opacity="0.75" />
      <path d={`M1600 ${floorY(0) - 150} L1170 ${800 - 70} L1170 800 L1600 1000Z`} fill="#cbbb9c" opacity="0.75" />

      {/* Paret del fons: calç amb parament de pedra a la part baixa */}
      <rect x="430" y="250" width="740" height="550" fill="#efe7d6" />
      <g clipPath="url(#hall-back)">
        <path d="M430 610 C 520 590 560 640 640 600 C 700 570 760 620 800 590 C 860 560 920 615 1000 590 C 1080 566 1120 610 1170 596 V800 H430Z" fill="#bcaa8a" />
        {backStones.filter((s) => s.y > 590).map((s, i) => (
          <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} fill={s.fill} opacity="0.95" />
        ))}
        <path d="M430 590 C 520 570 560 620 640 584 C 700 556 760 604 800 576 C 860 546 920 600 1000 574 C 1080 552 1120 594 1170 582 V560 H430Z" fill="#efe7d6" />
      </g>

      {/* Arc de pedra central (accés al despatx) */}
      <path d="M700 800 V560 A100 100 0 0 1 900 560 V800 H888 V560 A88 88 0 0 0 712 560 V800Z" fill="#d6c8ab" stroke="#9c8a6c" strokeWidth="1.5" />
      {Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI - (i / 10) * Math.PI;
        return <line key={i} x1={800 + Math.cos(a) * 88} y1={560 - Math.sin(a) * 88} x2={800 + Math.cos(a) * 100} y2={560 - Math.sin(a) * 100} stroke="#9c8a6c" strokeWidth="1.2" />;
      })}
      {/* Interior del despatx entrevist: llum de làmpada càlida */}
      <path d="M712 800 V560 A88 88 0 0 1 888 560 V800Z" fill="#6b5039" />
      <path d="M712 800 V560 A88 88 0 0 1 888 560 V800Z" fill="url(#hall-glow)" />
      <rect x="742" y="690" width="116" height="10" fill="#4a3627" />
      <rect x="752" y="700" width="8" height="70" fill="#4a3627" />
      <rect x="840" y="700" width="8" height="70" fill="#4a3627" />
      <path d="M818 690 l-6 -40 h20 l-6 40z" fill="#3e2e22" />
      <ellipse cx="822" cy="648" rx="18" ry="7" fill="#e8c27a" />
      {/* Fulla de porta del despatx, oberta cap a dins */}
      <path className="hall-leaf" d="M712 800 V560 A88 88 0 0 1 756 484 L756 790Z" fill="#6f5038" stroke="#4a3627" strokeWidth="1.5" />
      <g data-glow="despatx" className="hall-glow"><ellipse cx="800" cy="650" rx="190" ry="210" fill="url(#hall-glow)" /></g>

      {/* Placa ceràmica amb el nom */}
      <g>
        <rect x="914" y="486" width="72" height="38" fill="#f4efe5" stroke="#8a6a4a" strokeWidth="1.5" />
        <rect x="918" y="490" width="64" height="30" fill="none" stroke="#a85c3c" strokeWidth="0.8" />
        <text x="950" y="510" textAnchor="middle" fontFamily="'Cormorant Garamond Variable', Georgia, serif" fontSize="14" fill="#302d27" fontStyle="italic">Oriol Ruiz</text>
      </g>

      {/* Penjador amb barret de palla i cistell */}
      <g>
        <rect x="508" y="468" width="120" height="8" fill="#6f5038" />
        {[528, 568, 608].map((x) => <path key={x} d={`M${x} 476 v10 q0 6 6 6`} stroke="#3e2e22" strokeWidth="3" fill="none" />)}
        <ellipse cx="536" cy="510" rx="34" ry="9" fill="#d9bf7f" />
        <path d="M516 508 q20 -34 40 0z" fill="#e3cb8d" />
        <path d="M518 505 q18 -6 36 0" stroke="#8a5a3a" strokeWidth="3" fill="none" />
        <path d="M590 492 q18 -26 36 0" stroke="#8b6a42" strokeWidth="3" fill="none" />
        <path d="M584 500 h48 l-6 40 h-36z" fill="#b08a55" />
        <g stroke="#8b6a42" strokeWidth="1.2">{[508, 518, 528].map((y) => <line key={y} x1="586" x2="630" y1={y} y2={y} />)}</g>
      </g>
      {/* Llum d'oli penjada */}
      <g>
        <line x1="660" y1="137" x2="660" y2="300" stroke="#3e2e22" strokeWidth="2" />
        <path d="M646 300 h28 l-4 34 h-20z" fill="#5a4a3a" />
        <rect x="650" y="304" width="20" height="24" fill="#ffe3a6" />
        <circle className="lamp-glow" cx="660" cy="316" r="60" fill="url(#hall-glow)" opacity="0.7" />
      </g>

      {/* Finestra alta a la paret del fons amb raig de llum */}
      <g>
        <rect x="1012" y="330" width="56" height="74" fill="#fff4dc" stroke="#9c8a6c" strokeWidth="3" />
        <line x1="1040" y1="330" x2="1040" y2="404" stroke="#9c8a6c" strokeWidth="2" />
        <path className="light-ray" d="M1012 404 L1068 404 L1010 800 L860 800Z" fill="url(#hall-ray)" />
      </g>

      {/* Bancal de fusta i gerra */}
      <g>
        <rect x="470" y="704" width="160" height="14" fill="#6f5038" />
        <rect x="478" y="718" width="10" height="70" fill="#5a4230" />
        <rect x="612" y="718" width="10" height="70" fill="#5a4230" />
        <rect x="470" y="740" width="160" height="6" fill="#5a4230" />
        <path d="M520 704 C 506 680 512 650 530 640 L 546 640 C 564 650 570 680 556 704Z" fill="#a8603f" />
        <path d="M528 640 C 524 620 548 620 546 640" fill="none" stroke="#8b4c31" strokeWidth="3" />
      </g>
      {/* Consola amb llibre de visites */}
      <g>
        <rect x="960" y="700" width="150" height="12" fill="#6f5038" />
        <rect x="968" y="712" width="8" height="80" fill="#5a4230" />
        <rect x="1094" y="712" width="8" height="80" fill="#5a4230" />
        <path d="M990 700 l40 -8 l40 8z" fill="#efe4cc" stroke="#a48e70" />
        <rect x="1070" y="660" width="20" height="40" fill="#a3a885" opacity="0.6" />
        <path d="M1080 660 c -10 -20 -6 -40 0 -50 c 6 10 10 30 0 50" fill="#737b5b" />
      </g>

      {/* Terra */}
      {tiles}
      {/* Llum del jardí que entra pel terra */}
      <path d="M1428 920 L1307 864 L1060 880 L1120 1000 L1600 1000Z" fill="url(#hall-garden-spill)" />

      {/* Porta de l'habitació (paret esquerra) */}
      <path d="M181 430 L313 449 L313 866 L181 922Z" fill="#cbbb9c" />
      <path d="M193 447 L301 463 L301 860 L193 910Z" fill="#c9d1d3" />
      <path d="M193 447 L301 463 L301 860 L193 910Z" fill="#7c8a91" opacity="0.35" />
      {/* llum freda de matí de l'habitació */}
      <path d="M210 520 L290 535 L290 760 L210 790Z" fill="#eef1ee" opacity="0.6" />
      <path className="hall-leaf" d="M193 447 L240 420 L240 960 L193 910Z" fill="#7a5a43" stroke="#4a3627" strokeWidth="1.5" />
      <g data-glow="habitacio" className="hall-glow"><ellipse cx="250" cy="680" rx="170" ry="300" fill="url(#hall-glow)" /></g>

      {/* Porta del jardí (paret dreta), oberta a la llum */}
      <path d="M1295 432 L1440 410 L1440 928 L1295 870Z" fill="#cbbb9c" />
      <path d="M1307 448 L1428 428 L1428 920 L1307 864Z" fill="#cfdcc0" />
      <path d="M1307 448 L1428 428 L1428 560 L1307 570Z" fill="#e7ecd8" />
      <path d="M1307 640 C 1340 600 1380 620 1428 590 L1428 920 L1307 864Z" fill="#8d9470" />
      <path d="M1340 650 C 1350 560 1420 540 1428 560 L1428 680 C 1400 690 1360 690 1340 650Z" fill="#737b5b" />
      <path d="M1307 760 L1428 800 L1428 920 L1307 864Z" fill="#d7c9a3" />
      <path className="hall-leaf" d="M1428 428 L1490 400 L1490 960 L1428 920Z" fill="#7a5a43" stroke="#4a3627" strokeWidth="1.5" />
      <g stroke="#4a3627" strokeWidth="3" opacity="0.8">
        <line x1="1459" y1="414" x2="1459" y2="940" />
        <line x1="1428" y1="640" x2="1490" y2="630" />
      </g>
      <g data-glow="jardi" className="hall-glow"><ellipse cx="1370" cy="680" rx="190" ry="320" fill="url(#hall-glow)" /></g>

      {/* Ombres i gra */}
      <rect width="1600" height="1000" filter="url(#hall-grain)" />
      <rect width="1600" height="1000" fill="url(#hall-vignette)" pointerEvents="none" />
    </svg>
  );
});
