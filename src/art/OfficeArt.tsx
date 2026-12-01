/**
 * Despatx de la masia (viewBox 1600×1000): paret de calç amb bigues, finestra central,
 * prestatgeria i arxivador a la dreta, taula de fusta en primer pla.
 * Les carpetes (expedients) són elements HTML posats sobre la taula.
 */
import { memo } from 'react';
import { rng } from './util';

export const OfficeArt = memo(function OfficeArt() {
  const r = rng(21);
  const binders = Array.from({ length: 14 }, (_, i) => ({
    w: 18 + r() * 14, h: 70 + r() * 30,
    c: ['#737b5b', '#806048', '#a85c3c', '#c9a46a', '#5a4230', '#8b8f7a', '#b9a684'][Math.floor(r() * 7)], i,
  }));
  let bx = 1090;
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="off-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e5dccb" />
          <stop offset="1" stopColor="#efe7d7" />
        </linearGradient>
        <radialGradient id="off-window-light" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#fff5de" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff5de" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="off-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe2a3" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffe2a3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="off-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a6a4f" />
          <stop offset="1" stopColor="#6f5038" />
        </linearGradient>
        <linearGradient id="off-desk-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a4230" />
          <stop offset="1" stopColor="#3e2e22" />
        </linearGradient>
        <pattern id="off-grain" width="220" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 6 C 60 2 120 10 220 5 M0 15 C 80 19 150 11 220 16" stroke="#5e4431" strokeWidth="1.2" fill="none" opacity="0.45" />
        </pattern>
        <filter id="off-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.16 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      {/* Paret i sostre */}
      <rect width="1600" height="1000" fill="url(#off-wall)" />
      <rect y="0" width="1600" height="64" fill="#d8ccb6" />
      <rect y="56" width="1600" height="26" fill="#5a4230" />
      <rect y="80" width="1600" height="4" fill="#3e2e22" opacity="0.6" />

      {/* Finestra central amb porticons oberts */}
      <g>
        <rect x="640" y="160" width="320" height="380" fill="#d6c8ab" />
        <rect x="660" y="180" width="280" height="340" fill="#dfe4d8" />
        <path d="M660 420 C 720 380 800 400 860 370 S 930 380 940 372 V520 H660Z" fill="#a3a885" />
        <path d="M660 470 C 740 440 820 470 940 440 V520 H660Z" fill="#8d9470" />
        <circle cx="880" cy="380" r="40" fill="#737b5b" />
        <rect x="874" y="410" width="8" height="40" fill="#6b5a46" />
        <rect x="660" y="180" width="280" height="340" fill="url(#off-window-light)" />
        <g stroke="#7a5a43" strokeWidth="8" fill="none">
          <rect x="664" y="184" width="272" height="332" />
          <line x1="800" y1="184" x2="800" y2="516" />
          <line x1="664" y1="350" x2="936" y2="350" />
        </g>
        <path d="M640 160 L590 140 L590 560 L640 540Z" fill="#7a5a43" />
        <path d="M960 160 L1010 140 L1010 560 L960 540Z" fill="#7a5a43" />
        <rect x="630" y="540" width="340" height="16" fill="#cbbc9d" />
        {/* Test amb romaní a l'ampit */}
        <path d="M884 520 h40 l-5 20 h-30z" fill="#a8603f" />
        <g stroke="#6c7a4c" strokeWidth="3">{[0, 6, 12, 18, 24].map((d) => <line key={d} x1={890 + d} y1={520} x2={886 + d * 1.2} y2={490 - (d % 12)} />)}</g>
      </g>
      {/* Llum que entra */}
      <path d="M660 520 L940 520 L1180 760 L420 760Z" fill="#fff5de" opacity="0.28" />

      {/* Prestatgeria amb arxivadors */}
      <g>
        <rect x="1070" y="170" width="300" height="420" fill="#6f5038" />
        <rect x="1080" y="180" width="280" height="400" fill="#4a3627" />
        {[300, 440, 580].map((y) => <rect key={y} x="1074" y={y} width="292" height="12" fill="#806048" />)}
        {binders.slice(0, 9).map((b) => {
          const x = bx; bx += b.w + 3;
          return <rect key={b.i} x={x} y={300 - b.h} width={b.w} height={b.h} fill={b.c} />;
        })}
        {(() => { bx = 1090; return null; })()}
        {binders.slice(5, 14).map((b) => {
          const x = bx; bx += b.w + 3;
          return <rect key={`b${b.i}`} x={x} y={440 - b.h * 0.9} width={b.w} height={b.h * 0.9} fill={b.c} opacity="0.95" />;
        })}
        <rect x="1100" y="520" width="90" height="60" fill="#d9cdb4" />
        <rect x="1110" y="508" width="70" height="12" fill="#c9bb9c" />
        <path d="M1240 580 l20 -60 l28 0 l-8 60z" fill="#a8603f" />
      </g>

      {/* Arxivador */}
      <g>
        <rect x="1400" y="430" width="170" height="380" fill="#806048" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="1412" y={444 + i * 122} width="146" height="108" fill="#8a6a4f" stroke="#5a4230" strokeWidth="2" />
            <rect x="1462" y={490 + i * 122} width="46" height="12" rx="3" fill="#c9a46a" />
            <rect x="1470" y={460 + i * 122} width="30" height="18" fill="#efe4cc" />
          </g>
        ))}
      </g>

      {/* Quadre: plànol de la masia a la paret */}
      <g>
        <rect x="1400" y="220" width="170" height="130" fill="#f4efe5" stroke="#5a4230" strokeWidth="8" />
        <g stroke="#302d27" strokeWidth="2" fill="none" opacity="0.7">
          <rect x="1428" y="246" width="114" height="78" />
          <line x1="1466" y1="246" x2="1466" y2="324" />
          <line x1="1466" y1="285" x2="1542" y2="285" />
        </g>
        <circle cx="1515" cy="306" r="4" fill="#a85c3c" />
      </g>
      {/* Suro amb notes */}
      <g>
        <rect x="200" y="420" width="290" height="190" fill="#b99467" stroke="#6f5038" strokeWidth="6" />
        <rect x="222" y="440" width="70" height="60" fill="#f4efe5" transform="rotate(-4 257 470)" />
        <rect x="312" y="450" width="80" height="54" fill="#e9dcc0" transform="rotate(3 352 477)" />
        <rect x="402" y="436" width="66" height="70" fill="#f4efe5" transform="rotate(-2 435 471)" />
        <rect x="250" y="522" width="90" height="62" fill="#dfe4d8" transform="rotate(2 295 553)" />
        <rect x="362" y="526" width="96" height="58" fill="#f4efe5" transform="rotate(-3 410 555)" />
        {[[257, 444], [352, 452], [435, 440], [295, 526], [410, 530]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#a85c3c" />)}
      </g>

      {/* Taula: tauler en perspectiva */}
      <path d="M150 700 L1450 700 L1600 900 L0 900Z" fill="url(#off-desk)" />
      <path d="M150 700 L1450 700 L1600 900 L0 900Z" fill="url(#off-grain)" />
      <path d="M0 900 L1600 900 L1600 1000 L0 1000Z" fill="url(#off-desk-front)" />
      <line x1="0" y1="900" x2="1600" y2="900" stroke="#9a7a5c" strokeWidth="3" />

      {/* Llum de taula */}
      <g>
        <ellipse className="desk-lamp" cx="1240" cy="720" rx="260" ry="90" fill="url(#off-lamp)" />
        <ellipse cx="1270" cy="760" rx="46" ry="10" fill="#3e2e22" />
        <path d="M1270 756 L1250 640 L1300 600" stroke="#3e3428" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M1278 590 L1340 570 L1350 620 L1300 640Z" fill="#59604a" />
        <ellipse cx="1325" cy="632" rx="28" ry="8" fill="#ffe2a3" />
      </g>
      {/* Tinter, ploma i quadern de treball */}
      <g>
        <path d="M260 760 l140 -10 l20 60 l-150 12z" fill="#e9dcc0" stroke="#a48e70" />
        <path d="M268 766 l130 -9" stroke="#a48e70" />
        <line x1="336" y1="762" x2="350" y2="818" stroke="#a85c3c" strokeWidth="2" />
        <rect x="450" y="742" width="34" height="30" rx="4" fill="#302d27" />
        <line x1="470" y1="742" x2="510" y2="690" stroke="#5a4230" strokeWidth="3" />
      </g>
      <rect width="1600" height="1000" filter="url(#off-noise)" />
    </svg>
  );
});
