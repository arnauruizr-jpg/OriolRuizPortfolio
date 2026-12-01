/**
 * Jardí mediterrani (viewBox 1600×1000): lateral de la masia, olivera centenària,
 * banc de pedra, marge de pedra seca, camí i plantes aromàtiques.
 */
import { memo } from 'react';
import { rng, stoneCourses } from './util';

export const GardenArt = memo(function GardenArt() {
  const r = rng(77);
  const wall = stoneCourses(0, 120, 330, 720, 13, 0.9);
  const dry = stoneCourses(380, 700, 1220, 110, 99, 0.75);
  const canopy = Array.from({ length: 150 }, () => ({
    cx: 1080 + (r() - 0.5) * 640, cy: 300 + (r() - 0.5) * 240 + Math.abs(r() - 0.5) * 60,
    rx: 18 + r() * 26, ry: 9 + r() * 12, c: ['#7f8763', '#8d9470', '#737b5b', '#a3a885', '#6a7253', '#b2b596'][Math.floor(r() * 6)],
  }));
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe3d4" />
          <stop offset="0.6" stopColor="#f0e6cc" />
        </linearGradient>
        <clipPath id="g-wall"><path d="M0 60 L330 140 L330 840 L0 860Z" /></clipPath>
        <clipPath id="g-dry"><path d="M380 712 Q 900 690 1600 706 L1600 820 L380 820Z" /></clipPath>
        <filter id="g-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="41" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.14 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <radialGradient id="g-shade" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3d3a28" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3d3a28" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#g-sky)" />
      <path d="M300 560 C 500 520 700 545 900 525 S 1300 500 1600 530 V1000 H300Z" fill="#b8b79c" />
      <path d="M300 610 C 560 585 820 600 1100 585 S 1450 590 1600 600 V1000 H300Z" fill="#9fa283" />
      {/* Prat */}
      <path d="M0 690 Q 800 660 1600 690 V1000 H0Z" fill="#b9ad84" />

      {/* Lateral de la masia amb la porta per on hem sortit */}
      <g clipPath="url(#g-wall)">
        <rect x="0" y="40" width="340" height="840" fill="#b9a787" />
        {wall.map((s, i) => <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} fill={s.fill} />)}
      </g>
      <path d="M-20 40 L350 130 L350 146 L-20 58Z" fill="#9a6750" />
      <path d="M120 860 V560 A70 70 0 0 1 260 560 V860Z" fill="#d6c8ab" stroke="#9c8a6c" strokeWidth="2" />
      <path d="M134 860 V566 A56 56 0 0 1 246 566 V860Z" fill="#e8d6ad" />
      <path d="M134 860 V566 A56 56 0 0 1 190 512 V860Z" fill="#7a5a43" opacity="0.9" />
      {/* Bugambília a la paret */}
      <g>
        {Array.from({ length: 40 }, (_, i) => {
          const rr = rng(i + 400);
          return <circle key={i} cx={270 + rr() * 90} cy={300 + rr() * 260} r={6 + rr() * 8} fill={rr() > 0.5 ? '#9b4f62' : '#7d8662'} opacity="0.9" />;
        })}
      </g>

      {/* Marge de pedra seca */}
      <g clipPath="url(#g-dry)">
        <rect x="380" y="690" width="1220" height="140" fill="#a8977a" />
        {dry.map((s, i) => <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r + 2} fill={s.fill} />)}
      </g>

      {/* Camí */}
      <path d="M260 860 C 500 840 640 880 720 1000 H420 C 420 940 340 900 230 890Z" fill="#d9cba8" />
      {Array.from({ length: 14 }, (_, i) => {
        const rr = rng(i + 900);
        const t = i / 14;
        return <ellipse key={i} cx={300 + t * 360 + rr() * 30} cy={870 + t * 110} rx={22 + t * 26} ry={8 + t * 8} fill="#e6dbc0" stroke="#b4a482" />;
      })}

      {/* Olivera centenària */}
      <ellipse cx="1080" cy="830" rx="360" ry="60" fill="url(#g-shade)" />
      <path d="M1020 840 C 1030 760 990 700 1020 620 C 1040 560 980 500 1000 440 L1030 440 C 1030 500 1080 540 1070 600 C 1110 540 1150 500 1190 450 L1214 462 C 1180 520 1120 580 1110 640 C 1100 720 1140 780 1150 840Z" fill="#6b5a46" />
      <path d="M1040 820 C 1050 760 1030 700 1050 640" stroke="#4f4234" strokeWidth="4" fill="none" opacity="0.5" />
      <path d="M1100 830 C 1096 780 1110 730 1100 680" stroke="#4f4234" strokeWidth="3" fill="none" opacity="0.5" />
      <g className="sway sway--slow">
        {canopy.map((l, i) => <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill={l.c} opacity="0.93" />)}
      </g>

      {/* Banc de pedra sota l'olivera */}
      <g>
        <rect x="1180" y="776" width="230" height="20" fill="#d6c8ab" stroke="#8e7c60" />
        <rect x="1196" y="796" width="26" height="44" fill="#bfae8f" />
        <rect x="1368" y="796" width="26" height="44" fill="#bfae8f" />
        <path d="M1260 776 h70 l-6 -14 h-58z" fill="#806048" />
      </g>

      {/* Testos de terrissa i aromàtiques */}
      {[[560, 880, '#8e83a6'], [700, 900, ''], [1460, 900, '#8e83a6']].map(([x, y, f], i) => (
        <g key={i} className="sway sway--small" style={{ transformOrigin: `${x}px ${y}px` }}>
          {Array.from({ length: 10 }, (_, j) => {
            const rr = rng(i * 50 + j);
            return <ellipse key={j} cx={(x as number) + (rr() - 0.5) * 90} cy={(y as number) - 14 - rr() * 30} rx={16 + rr() * 12} ry={10 + rr() * 8} fill={j % 2 ? '#7d8662' : '#6f7856'} />;
          })}
          {f ? Array.from({ length: 16 }, (_, j) => {
            const rr = rng(i * 80 + j);
            const fx = (x as number) + (rr() - 0.5) * 84, fy = (y as number) - 30 - rr() * 20;
            return <line key={`f${j}`} x1={fx} y1={fy} x2={fx + (rr() - 0.5) * 6} y2={fy - 22} stroke={f as string} strokeWidth="4" strokeLinecap="round" />;
          }) : null}
        </g>
      ))}
      <g>
        <path d="M860 900 h60 l-8 50 h-44z" fill="#a8603f" />
        <rect x="854" y="892" width="72" height="12" fill="#b56c49" />
        <g stroke="#6c7a4c" strokeWidth="3">{Array.from({ length: 9 }, (_, i) => <line key={i} x1={866 + i * 6} y1="892" x2={860 + i * 8} y2={850 - (i % 3) * 10} />)}</g>
      </g>
      <rect width="1600" height="1000" filter="url(#g-noise)" />
    </svg>
  );
});
