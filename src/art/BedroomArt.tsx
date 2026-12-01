/**
 * Habitació (viewBox 1600×1000): paret de calç, finestra amb llum de matí, llit amb llençols
 * de lli, prestatge amb els tres llibres de la formació i una cadira amb la llibreta dels valors.
 */
import { memo } from 'react';

export const BEDROOM_HOTSPOTS = {
  shelf: { x: 648, y: 294, w: 150, h: 122 },
  notebook: { x: 1330, y: 628, w: 190, h: 84 },
};

export const BedroomArt = memo(function BedroomArt() {
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bed-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9e1d0" />
          <stop offset="0.7" stopColor="#f2ebdc" />
          <stop offset="1" stopColor="#f6f0e3" />
        </linearGradient>
        <linearGradient id="bed-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6e0" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff6e0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bed-sheet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4efe5" />
          <stop offset="1" stopColor="#ddd3c0" />
        </linearGradient>
        <filter id="bed-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="31" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.14 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <rect width="1600" height="1000" fill="url(#bed-wall)" />
      {/* Sostre i biga */}
      <rect width="1600" height="62" fill="#ddd2bd" />
      <rect y="54" width="1600" height="24" fill="#5a4230" />
      {/* Terra de rajola */}
      <rect y="820" width="1600" height="180" fill="#b0704f" />
      <g stroke="#8a5038" strokeWidth="1.5">
        {[860, 910, 970].map((y) => <line key={y} x1="0" x2="1600" y1={y} y2={y} />)}
        {Array.from({ length: 17 }, (_, i) => <line key={i} x1={i * 100 + (i % 2) * 20} x2={i * 110 - 60} y1="820" y2="1000" />)}
      </g>
      <rect y="812" width="1600" height="10" fill="#cbbb9c" />

      {/* Finestra amb porticons */}
      <g>
        <rect x="1060" y="190" width="250" height="380" fill="#d6c8ab" />
        <rect x="1078" y="208" width="214" height="344" fill="#e3e9e1" />
        <path d="M1078 430 C 1140 400 1200 420 1292 396 V552 H1078Z" fill="#a3a885" />
        <path d="M1078 480 C 1160 456 1220 480 1292 462 V552 H1078Z" fill="#8d9470" />
        <ellipse cx="1240" cy="420" rx="36" ry="26" fill="#9aa07c" />
        <g stroke="#7a5a43" strokeWidth="7" fill="none">
          <rect x="1081" y="211" width="208" height="338" />
          <line x1="1185" y1="211" x2="1185" y2="549" />
          <line x1="1081" y1="380" x2="1289" y2="380" />
        </g>
        <path d="M1060 190 L1010 172 L1010 592 L1060 570Z" fill="#7a5a43" />
        <path d="M1310 190 L1360 172 L1360 592 L1310 570Z" fill="#7a5a43" />
        <g stroke="#5e4533" strokeWidth="1.2">
          {Array.from({ length: 22 }, (_, i) => <line key={i} x1="1014" x2="1056" y1={196 + i * 18} y2={196 + i * 18} />)}
          {Array.from({ length: 22 }, (_, i) => <line key={`r${i}`} x1="1314" x2="1356" y1={196 + i * 18} y2={196 + i * 18} />)}
        </g>
        <rect x="1050" y="570" width="270" height="14" fill="#cbbc9d" />
      </g>
      {/* Raig de llum cap al llit */}
      <path className="light-ray" d="M1078 552 L1292 552 L1060 900 L640 900Z" fill="url(#bed-beam)" />

      {/* Prestatge amb llibres */}
      <g>
        <rect x="620" y="408" width="290" height="12" fill="#6f5038" />
        <path d="M640 420 l10 20 h6 l-6 -20z M880 420 l-10 20 h-6 l6 -20z" fill="#5a4230" />
        {/* tres llibres de la formació */}
        <rect x="662" y="318" width="36" height="90" fill="#c9a46a" />
        <rect x="702" y="304" width="42" height="104" fill="#737b5b" />
        <rect x="748" y="312" width="38" height="96" fill="#a85c3c" />
        <g stroke="#f4efe5" strokeWidth="2" opacity="0.7">
          <line x1="666" x2="694" y1="330" y2="330" /><line x1="706" x2="740" y1="318" y2="318" /><line x1="752" x2="782" y1="326" y2="326" />
        </g>
        {/* altres llibres */}
        <rect x="796" y="352" width="16" height="56" fill="#b9a684" />
        <rect x="814" y="346" width="14" height="62" fill="#8b8f7a" />
        <path d="M832 408 l40 -48 l10 8 l-40 48z" fill="#806048" />
        <path d="M630 408 h26 v-20 h-26z" fill="#a8603f" />
      </g>

      {/* Llit */}
      <g>
        <rect x="540" y="520" width="480" height="150" fill="#7a5a43" />
        <rect x="552" y="532" width="456" height="10" fill="#8a6a4f" />
        {[600, 680, 760, 840, 920].map((x) => <rect key={x} x={x} y="550" width="8" height="110" fill="#6a4c37" />)}
        <path d="M520 660 Q 780 630 1040 660 L1060 790 L500 790Z" fill="url(#bed-sheet)" />
        <path d="M560 640 Q 640 610 720 640 Q 700 676 580 676Z" fill="#fbf7ee" />
        <path d="M740 640 Q 820 612 900 642 Q 880 676 760 676Z" fill="#fbf7ee" />
        <path d="M500 730 Q 780 700 1060 730 L1066 800 L494 800Z" fill="#737b5b" />
        <path d="M500 744 Q 780 714 1060 744" stroke="#5c6447" strokeWidth="3" fill="none" />
        <rect x="494" y="800" width="572" height="16" fill="#6a4c37" />
        <rect x="506" y="816" width="16" height="20" fill="#5a4230" />
        <rect x="1038" y="816" width="16" height="20" fill="#5a4230" />
      </g>

      {/* Calaixera */}
      <g>
        <rect x="170" y="620" width="270" height="200" fill="#806048" />
        <rect x="160" y="608" width="290" height="16" fill="#6f5038" />
        {[640, 700, 760].map((y) => (
          <g key={y}>
            <rect x="186" y={y} width="238" height="50" fill="#8a6a4f" stroke="#5a4230" strokeWidth="2" />
            <circle cx="250" cy={y + 25} r="5" fill="#c9a46a" />
            <circle cx="360" cy={y + 25} r="5" fill="#c9a46a" />
          </g>
        ))}
        <path d="M220 608 C 206 584 214 556 232 548 L248 548 C 266 556 274 584 260 608Z" fill="#e9dcc0" stroke="#a48e70" />
        <path d="M232 548 C 228 520 252 520 248 548" fill="none" stroke="#a48e70" strokeWidth="2" />
        <g stroke="#737b5b" strokeWidth="2.5">{[-10, -4, 2, 8].map((d) => <line key={d} x1={240 + d} y1={548} x2={236 + d * 2} y2={504 - Math.abs(d)} />)}</g>
        <rect x="330" y="586" width="70" height="22" fill="#d7b47c" />
        <rect x="336" y="576" width="60" height="10" fill="#c9a46a" />
      </g>

      {/* Cadira amb la llibreta dels valors */}
      <g>
        <rect x="1360" y="520" width="12" height="300" fill="#5a4230" />
        <rect x="1480" y="520" width="12" height="300" fill="#5a4230" />
        {[548, 584, 620].map((y) => <rect key={y} x="1360" y={y} width="132" height="8" fill="#6f5038" />)}
        <path d="M1340 676 L1510 676 L1520 700 L1330 700Z" fill="#c9a46a" />
        <g stroke="#a8864f" strokeWidth="1.2">{Array.from({ length: 10 }, (_, i) => <line key={i} x1={1340 + i * 18} y1="678" x2={1336 + i * 19} y2="698" />)}</g>
        <rect x="1336" y="700" width="12" height="120" fill="#5a4230" />
        <rect x="1502" y="700" width="12" height="120" fill="#5a4230" />
        <path d="M1372 668 L1466 660 L1470 676 L1376 684Z" fill="#302d27" />
        <path d="M1378 664 L1462 657 L1464 666 L1380 673Z" fill="#f4efe5" />
        <line x1="1420" y1="660" x2="1424" y2="680" stroke="#a85c3c" strokeWidth="2" />
      </g>
      <rect width="1600" height="1000" filter="url(#bed-noise)" />
    </svg>
  );
});
