/**
 * Bedroom, office and garden scenes (viewBox 1600×1000), baked to WebP by scripts/bake-art.mjs.
 */
import type { ReactElement, ReactNode } from 'react';
import { DressedBlock, MaterialDefs, Masonry, TileRoof } from './materials';
import { rng } from './util';

export const BEDROOM_HOTSPOTS = {
  shelf: { x: 648, y: 294, w: 150, h: 122 },
  notebook: { x: 1330, y: 628, w: 190, h: 84 },
};

const Svg = ({ children }: { children: ReactNode }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000">
    <MaterialDefs />
    <defs>
      <radialGradient id="vig" cx="0.5" cy="0.5" r="0.78">
        <stop offset="0.6" stopColor="#1b1209" stopOpacity="0" /><stop offset="1" stopColor="#1b1209" stopOpacity="0.5" />
      </radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff2c8" stopOpacity="0.6" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="linen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f1e6" /><stop offset="1" stopColor="#d9cfba" /></linearGradient>
    </defs>
    {children}
  </svg>
);

function Plaster({ y0 = 0, y1 = 820, tone = '#e4d8bd' }: { y0?: number; y1?: number; tone?: string }) {
  const r = rng(8);
  return (
    <g>
      <rect y={y0} width="1600" height={y1 - y0} fill={tone} />
      <g filter="url(#f-plaster)"><rect y={y0} width="1600" height={y1 - y0} fill={tone} /></g>
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={r() * 1600} cy={y0 + r() * (y1 - y0)} rx={90 + r() * 170} ry={50 + r() * 90} fill={i % 2 ? '#b9a67e' : '#f3e9d0'} opacity="0.25" filter="url(#f-blur24)" />)}
    </g>
  );
}

function Ceiling({ h = 84 }: { h?: number }) {
  return (
    <g>
      <g filter="url(#f-wood)"><rect width="1600" height={h} fill="#6a4c36" /></g>
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1="0" x2="1600" y1={8 + i * 13} y2={8 + i * 13} stroke="#2b1c11" strokeWidth="1.3" opacity="0.5" />)}
      <g filter="url(#f-wood)"><rect y={h - 20} width="1600" height="30" fill="#5b4130" /></g>
      <rect y={h - 20} width="1600" height="3" fill="#d2a875" opacity="0.3" />
      <rect y={h + 10} width="1600" height="44" fill="url(#g-down-shadow)" opacity="0.65" />
    </g>
  );
}

function TileFloor({ y = 820, tone = '#a45f3f' }: { y?: number; tone?: string }) {
  const rows: ReactElement[] = [];
  let yy = y, h = 14, k = 0;
  while (yy < 1000) {
    rows.push(<line key={'h' + k} x1="0" y1={yy} x2="1600" y2={yy} stroke="#6a3822" strokeWidth={1 + k * 0.3} opacity="0.7" />);
    const tw = 50 + k * 20;
    for (let x = (k % 2) * tw * 0.5 - tw; x < 1600 + tw; x += tw) rows.push(<line key={`v${k}-${x}`} x1={x} y1={yy} x2={x + (x - 800) * 0.05} y2={yy + h} stroke="#6a3822" strokeWidth={1 + k * 0.2} opacity="0.5" />);
    yy += h; h *= 1.3; k++;
  }
  return (
    <g>
      <rect y={y} width="1600" height={1000 - y} fill={tone} />
      <g filter="url(#f-clay)" opacity="0.7"><rect y={y} width="1600" height={1000 - y} fill={tone} /></g>
      <rect y={y} width="1600" height={1000 - y} fill="url(#g-up-shadow)" opacity="0.15" />
      {rows}
      <g filter="url(#f-wood)"><rect y={y - 20} width="1600" height="22" fill="#5b4130" /></g>
      <rect y={y - 20} width="1600" height="3" fill="#d0a572" opacity="0.4" />
    </g>
  );
}

function Landscape({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const r = rng(x);
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs><linearGradient id={`ls${x}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb2cc" /><stop offset="1" stopColor="#f3e2b4" /></linearGradient></defs>
      <rect width="100" height="100" fill={`url(#ls${x})`} />
      <ellipse cx="25" cy="22" rx="20" ry="5" fill="#fff" opacity="0.6" /><ellipse cx="68" cy="15" rx="24" ry="4" fill="#fff" opacity="0.5" />
      <path d="M0 52 C 20 40 40 54 60 44 S 90 46 100 42 V100 H0Z" fill="#9fa876" />
      <path d="M0 64 C 30 54 55 68 100 56 V100 H0Z" fill="#8a965f" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1="0" x2="100" y1={62 + i * 3.4} y2={60 + i * 3.4 + (r() - 0.5) * 4} stroke="#b0b270" strokeWidth="0.7" opacity="0.7" />)}
      <rect x="20" y="40" width="9" height="6" fill="#e3d4b0" /><path d="M19 40 L24.5 35 L30 40Z" fill="#b0613c" />
      {[12, 40, 58, 80].map((cx) => <ellipse key={cx} cx={cx} cy="58" rx="4" ry="3" fill="#657246" />)}
    </svg>
  );
}

function Window({ x, y, w, h, shutters = true }: { x: number; y: number; w: number; h: number; shutters?: boolean }) {
  const sw = w * 0.4;
  return (
    <g>
      <rect x={x - 16} y={y - 12} width={w + 32} height={h + 36} fill="#1b130b" opacity="0.4" filter="url(#f-blur10)" />
      {Array.from({ length: Math.ceil(h / 40) + 1 }, (_, i) => (
        <g key={i}>
          <DressedBlock x={x - 18} y={y - 14 + i * 40} w={i % 2 ? 18 : 26} h={39} seed={i + x} />
          <DressedBlock x={x + w + 18 - (i % 2 ? 18 : 26)} y={y - 14 + i * 40} w={i % 2 ? 18 : 26} h={39} seed={i + 50 + x} />
        </g>
      ))}
      <DressedBlock x={x - 18} y={y - 24} w={w + 36} h={24} seed={x + 9} />
      <rect x={x - 26} y={y + h} width={w + 52} height="18" rx="3" fill="#d6c8aa" stroke="#8f7b5c" />
      <rect x={x - 26} y={y + h} width={w + 52} height="18" rx="3" fill="url(#g-stone-shade)" />
      <Landscape x={x} y={y} w={w} h={h} />
      <path d={`M${x} ${y} h${w * 0.5} L${x} ${y + h * 0.55}Z`} fill="#fff" opacity="0.2" />
      <g stroke="#6b4c35" strokeWidth="9" fill="none">
        <rect x={x} y={y} width={w} height={h} />
        <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} />
        <line x1={x} y1={y + h * 0.4} x2={x + w} y2={y + h * 0.4} />
      </g>
      <g stroke="#e0c9a0" strokeWidth="1.5" opacity="0.5" fill="none"><rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} /></g>
      {shutters ? [x - 16 - sw, x + w + 16].map((sx, i) => (
        <g key={i}>
          <g filter="url(#f-wood)"><rect x={sx} y={y - 10} width={sw} height={h + 28} fill="#5d6a46" /></g>
          <rect x={sx} y={y - 10} width={sw} height={h + 28} fill="url(#g-wood-shade)" />
          {Array.from({ length: Math.floor((h + 20) / 12) }, (_, j) => <g key={j}><rect x={sx + 5} y={y - 2 + j * 12} width={sw - 10} height="5" fill="#1e140c" opacity="0.45" /><rect x={sx + 5} y={y - 3 + j * 12} width={sw - 10} height="1.4" fill="#e8dcb8" opacity="0.3" /></g>)}
          <rect x={sx} y={y - 10} width={sw} height={h + 28} fill="none" stroke="#2a1d12" strokeWidth="2" />
        </g>
      )) : null}
    </g>
  );
}

function Books({ x, y, n, seed, maxH = 100 }: { x: number; y: number; n: number; seed: number; maxH?: number }) {
  const r = rng(seed);
  let cx = x;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const w = 14 + r() * 16, h = maxH * (0.6 + r() * 0.4), c = ['#737b5b', '#7a5a43', '#a85c3c', '#c9a46a', '#4a5b6e', '#8b8f7a', '#b9a684', '#6b2f2a', '#3f5a34'][Math.floor(r() * 9)];
        const lean = i % 9 === 8 ? 8 : 0;
        const bx = cx; cx += w + 1.5;
        return (
          <g key={i} transform={lean ? `rotate(${lean} ${bx + w} ${y})` : undefined}>
            <rect x={bx} y={y - h} width={w} height={h} fill={c} />
            <rect x={bx} y={y - h} width={w} height={h} fill="url(#g-wood-shade)" opacity="0.5" />
            <rect x={bx + 1} y={y - h + 6} width={w - 2} height="2.4" fill="#e8d7a8" opacity="0.7" />
            <rect x={bx + 1} y={y - 12} width={w - 2} height="2" fill="#e8d7a8" opacity="0.5" />
            <rect x={bx + w * 0.25} y={y - h * 0.62} width={w * 0.5} height="7" fill="#efe4cc" opacity="0.55" />
          </g>
        );
      })}
    </g>
  );
}

function Vase({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 2} rx="26" ry="5" fill="#150e08" opacity="0.4" filter="url(#f-blur4)" />
      {[-22, -12, -4, 6, 16, 24].map((d, i) => <g key={d}><path d={`M${x} ${y - 30} q${d * 0.4} -36 ${d * 1.5} -${70 + (i % 3) * 14}`} stroke="#5a6e40" strokeWidth="2.2" fill="none" /><circle cx={x + d * 1.5} cy={y - 100 - (i % 3) * 14} r="9" fill={['#e8c552', '#f2ede0', '#d9697a', '#e8c552', '#c24a3a', '#f2ede0'][i]} /><circle cx={x + d * 1.5 - 2} cy={y - 102 - (i % 3) * 14} r="3" fill="#fff" opacity="0.5" /></g>)}
      <g filter="url(#f-clay)"><path d={`M${x - 14} ${y} q-10 -22 4 -32 h20 q14 10 4 32z`} fill="#d9cdb0" /></g>
      <path d={`M${x - 14} ${y} q-10 -22 4 -32 h20 q14 10 4 32z`} fill="url(#g-wood-shade)" opacity="0.5" />
    </g>
  );
}

/* ================================================================ BEDROOM */
export function BedroomArt() {
  return (
    <Svg>
      <Plaster y1={820} tone="#e8dcc2" />
      <Ceiling />
      <TileFloor y={820} />
      <rect y="820" width="1600" height="30" fill="url(#g-down-shadow)" opacity="0.6" />

      <Window x={1080} y={200} w={200} h={320} />
      {/* sun beam across the wall and floor */}
      <path d="M1080 200 L1280 200 L1100 820 L560 820Z" fill="url(#beam)" opacity="0.55" />
      <path d="M560 820 L1100 820 L860 1000 L240 1000Z" fill="#fff0c0" opacity="0.2" />
      {/* rug */}
      <g>
        <path d="M420 880 H1100 L1160 980 H360Z" fill="#7d4d3a" />
        <path d="M420 880 H1100 L1160 980 H360Z" fill="none" stroke="#e8d7a8" strokeWidth="3.4" />
        <g filter="url(#f-plaster)" opacity="0.5"><path d="M420 880 H1100 L1160 980 H360Z" fill="#c07b58" /></g>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${470 + i * 100} 896 l22 -10 l22 10 l-22 10z`} fill="none" stroke="#e8d7a8" strokeWidth="1.6" opacity="0.75" transform={`translate(0 ${i * 0})`} />)}
      </g>

      {/* bed: carved headboard, linen, wool blanket, bolster */}
      <g>
        <ellipse cx="780" cy="826" rx="300" ry="20" fill="#150e08" opacity="0.5" filter="url(#f-blur10)" />
        <g filter="url(#f-wood)"><path d="M520 840 V470 q0 -26 28 -26 H1012 q28 0 28 26 V840z" fill="#6f5038" /></g>
        <path d="M520 840 V470 q0 -26 28 -26 H1012 q28 0 28 26 V840z" fill="url(#g-wood-shade)" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={570 + i * 90} y="480" width="70" height="120" rx="6" fill="none" stroke="#3d2819" strokeWidth="3" opacity="0.6" />)}
        <rect x="520" y="440" width="520" height="10" fill="#8a6a4f" /><rect x="520" y="440" width="520" height="2" fill="#e0bd8a" opacity="0.5" />
        <path d="M500 640 Q 780 610 1060 640 L1080 800 L480 800Z" fill="url(#linen)" />
        <path d="M500 640 Q 780 610 1060 640" fill="none" stroke="#b9ad92" strokeWidth="2" />
        {/* pillows */}
        <path d="M560 636 Q 650 586 740 632 Q 720 686 590 684Z" fill="#fbf7ee" /><path d="M570 640 Q 650 606 730 636" fill="none" stroke="#d6ccb6" strokeWidth="2" />
        <path d="M770 634 Q 860 584 950 632 Q 930 686 800 684Z" fill="#fbf7ee" /><path d="M780 638 Q 860 604 940 636" fill="none" stroke="#d6ccb6" strokeWidth="2" />
        {/* blanket */}
        <path d="M480 716 Q 780 684 1080 716 L1090 808 L470 808Z" fill="#6f7a52" />
        <g filter="url(#f-plaster)" opacity="0.6"><path d="M480 716 Q 780 684 1080 716 L1090 808 L470 808Z" fill="#8a9468" /></g>
        {[728, 748, 768].map((y, i) => <path key={y} d={`M${482 - i} ${y} Q 780 ${y - 32} ${1078 + i} ${y}`} fill="none" stroke={i === 1 ? '#e8d7a8' : '#5a6340'} strokeWidth={i === 1 ? 4 : 2.4} />)}
        <path d="M480 716 Q 780 684 1080 716" fill="none" stroke="#e8d7a8" strokeWidth="3" opacity="0.6" />
        <path d="M600 720 Q 780 700 960 724 L930 760 Q 780 740 640 760Z" fill="#000" opacity="0.08" />
        {/* footboard */}
        <g filter="url(#f-wood)"><rect x="470" y="796" width="620" height="38" rx="4" fill="#6f5038" /></g>
        <rect x="470" y="796" width="620" height="3" fill="#e0bd8a" opacity="0.5" />
        <rect x="482" y="834" width="18" height="24" fill="#4f3826" /><rect x="1060" y="834" width="18" height="24" fill="#4f3826" />
      </g>

      {/* shelf with the three books (hotspot) */}
      <g>
        <g filter="url(#f-blur4)"><rect x="640" y="418" width="300" height="12" fill="#1b130b" opacity="0.5" transform="translate(4 8)" /></g>
        <g filter="url(#f-wood)"><rect x="620" y="408" width="320" height="14" fill="#7b5a40" /></g>
        <rect x="620" y="408" width="320" height="2.5" fill="#e0bd8a" opacity="0.5" />
        <path d="M640 422 l12 24 h8 l-8 -24z M900 422 l-12 24 h-8 l8 -24z" fill="#5b4130" />
        <rect x="662" y="318" width="36" height="90" fill="#c9a46a" /><rect x="662" y="318" width="36" height="90" fill="url(#g-wood-shade)" opacity="0.5" />
        <rect x="702" y="304" width="42" height="104" fill="#737b5b" /><rect x="702" y="304" width="42" height="104" fill="url(#g-wood-shade)" opacity="0.5" />
        <rect x="748" y="312" width="38" height="96" fill="#a85c3c" /><rect x="748" y="312" width="38" height="96" fill="url(#g-wood-shade)" opacity="0.5" />
        <g stroke="#f4efe5" strokeWidth="2" opacity="0.8"><line x1="666" x2="694" y1="332" y2="332" /><line x1="706" x2="740" y1="320" y2="320" /><line x1="752" x2="782" y1="328" y2="328" /><line x1="666" x2="694" y1="396" y2="396" /><line x1="706" x2="740" y1="396" y2="396" /><line x1="752" x2="782" y1="396" y2="396" /></g>
        <rect x="670" y="350" width="20" height="26" fill="#efe4cc" opacity="0.6" />
        <Books x={796} y={408} n={4} seed={3} maxH={72} />
        <path d="M884 408 q-6 -30 4 -42 q14 6 12 42z" fill="#d9cdb0" stroke="#8f7b5c" />
        <path d="M894 366 q-2 -22 -14 -30 M894 366 q10 -22 24 -24" stroke="#5a6e40" strokeWidth="2.4" fill="none" />
        <circle cx="880" cy="334" r="5" fill="#d9697a" /><circle cx="918" cy="342" r="5" fill="#e8c552" />
      </g>

      {/* chest of drawers + mirror + vase */}
      <g>
        <ellipse cx="300" cy="826" rx="170" ry="14" fill="#150e08" opacity="0.5" filter="url(#f-blur4)" />
        <g filter="url(#f-wood)"><rect x="160" y="620" width="280" height="206" fill="#7b5a40" /></g>
        <rect x="160" y="620" width="280" height="206" fill="url(#g-wood-shade)" />
        <rect x="150" y="606" width="300" height="18" fill="#6a4a33" /><rect x="150" y="606" width="300" height="3" fill="#e0bd8a" opacity="0.5" />
        {[640, 704, 768].map((y) => (
          <g key={y}>
            <rect x="178" y={y} width="244" height="54" fill="#86644a" stroke="#3d2819" strokeWidth="2.4" />
            <rect x="186" y={y + 7} width="228" height="40" fill="none" stroke="#b98d5e" strokeWidth="1" opacity="0.6" />
            <circle cx="260" cy={y + 27} r="6" fill="#d9b25c" stroke="#7a5d22" /><circle cx="340" cy={y + 27} r="6" fill="#d9b25c" stroke="#7a5d22" />
            <circle cx="258" cy={y + 25} r="2" fill="#fff3c8" /><circle cx="338" cy={y + 25} r="2" fill="#fff3c8" />
          </g>
        ))}
        {[170, 410].map((x) => <rect key={x} x={x} y="826" width="20" height="26" fill="#4f3826" />)}
        <Vase x={232} y={606} />
        {/* linen runner + candle */}
        <rect x="290" y="601" width="110" height="7" fill="#efe4cc" /><rect x="360" y="568" width="14" height="33" fill="#f4ecd8" /><ellipse cx="367" cy="558" rx="4" ry="9" fill="#ffe29a" />
        <ellipse cx="367" cy="560" rx="40" ry="40" fill="url(#g-glow)" opacity="0.7" />
        {/* round mirror above */}
        <circle cx="300" cy="408" r="82" fill="#c9a24e" /><circle cx="300" cy="408" r="82" fill="url(#g-wood-shade)" opacity="0.4" />
        <circle cx="300" cy="408" r="70" fill="#a9bbbd" /><circle cx="300" cy="408" r="70" fill="#4b5f64" opacity="0.4" />
        <path d="M250 370 q40 -36 82 -8 q-48 -10 -82 8z" fill="#fff" opacity="0.28" /><path d="M260 450 q50 20 80 -26" fill="none" stroke="#fff" strokeWidth="6" opacity="0.1" />
        <circle cx="300" cy="408" r="82" fill="none" stroke="#7a5d22" strokeWidth="2" />
      </g>

      {/* framed pictures + hanging linen garland */}
      <g>
        {[[470, 250, 100, 76], [590, 232, 52, 66]].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x + 4} y={y + 8} width={w} height={h} fill="#150e08" opacity="0.35" filter="url(#f-blur4)" />
            <rect x={x} y={y} width={w} height={h} fill="#6d4a2c" stroke="#b58c4f" strokeWidth="2" /><rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill="#efe6d1" />
            <Landscape x={x + 10} y={y + 10} w={w - 20} h={h - 20} />
          </g>
        ))}
      </g>

      {/* armchair with the values notebook (hotspot) */}
      <g>
        <ellipse cx="1430" cy="828" rx="120" ry="12" fill="#150e08" opacity="0.5" filter="url(#f-blur4)" />
        <g filter="url(#f-wood)">
          <rect x="1350" y="520" width="14" height="310" fill="#5b4130" /><rect x="1496" y="520" width="14" height="310" fill="#5b4130" />
          {[544, 584, 624].map((y) => <rect key={y} x="1350" y={y} width="160" height="10" fill="#6f5038" />)}
          <rect x="1330" y="700" width="14" height="130" fill="#5b4130" /><rect x="1516" y="700" width="14" height="130" fill="#5b4130" />
        </g>
        <path d="M1330 688 L1530 688 L1542 716 L1318 716Z" fill="#c9a46a" />
        <g stroke="#a8864f" strokeWidth="1.2">{Array.from({ length: 12 }, (_, i) => <line key={i} x1={1332 + i * 18} y1="690" x2={1328 + i * 19} y2="714" />)}</g>
        <rect x="1318" y="716" width="224" height="8" fill="#a8864f" />
        {/* cushion + notebook + pencil */}
        <path d="M1370 688 q16 -34 62 -26 q34 8 36 26z" fill="#6f7a52" />
        <path d="M1380 672 L1478 662 L1484 682 L1386 692Z" fill="#2c2a25" /><path d="M1388 668 L1474 659 L1477 670 L1390 679Z" fill="#f4efe5" />
        <g stroke="#a99b80" strokeWidth="1"><line x1="1392" y1="671" x2="1470" y2="663" /><line x1="1392" y1="675" x2="1470" y2="667" /></g>
        <line x1="1430" y1="662" x2="1434" y2="684" stroke="#a85c3c" strokeWidth="2.4" />
        <rect x="1400" y="650" width="80" height="6" fill="#d9b25c" transform="rotate(-8 1440 653)" />
      </g>

      {/* ceiling lamp reflection + dust motes in the beam */}
      {Array.from({ length: 34 }, (_, i) => { const q = rng(i + 5); return <circle key={i} cx={760 + q() * 380} cy={300 + q() * 460} r={1 + q() * 1.8} fill="#fff8e0" opacity={0.25 + q() * 0.4} />; })}
      <rect width="1600" height="1000" fill="url(#vig)" />
      <rect width="1600" height="1000" filter="url(#f-grain)" opacity="0.8" />
    </Svg>
  );
}

/* ================================================================== OFFICE */
export function OfficeArt() {
  const r = rng(21);
  return (
    <Svg>
      <Plaster y1={1000} tone="#e1d4b8" />
      <Ceiling />
      {/* wainscot of dark oak panels */}
      <g>
        <g filter="url(#f-wood)"><rect y="640" width="1600" height="360" fill="#4a3322" /></g>
        {Array.from({ length: 10 }, (_, i) => <g key={i}><rect x={20 + i * 160} y="668" width="130" height="250" fill="#3d2819" stroke="#1a0f08" strokeWidth="2" /><rect x={30 + i * 160} y="678" width="110" height="230" fill="none" stroke="#7b5a40" strokeWidth="1.2" opacity="0.7" /></g>)}
        <g filter="url(#f-wood)"><rect y="630" width="1600" height="18" fill="#6a4a33" /></g>
        <rect y="630" width="1600" height="3" fill="#e0bd8a" opacity="0.45" />
        <rect y="648" width="1600" height="26" fill="url(#g-down-shadow)" opacity="0.5" />
      </g>

      <Window x={640} y={170} w={320} h={380} />
      <path d="M640 550 L960 550 L1180 780 L400 780Z" fill="url(#beam)" opacity="0.45" />
      {/* rosemary on the sill */}
      <g>
        <g filter="url(#f-clay)"><path d="M860 548 h50 l-6 28 h-38z" fill="#b3643e" /></g>
        <g filter="url(#f-leaf)">{Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={870 + (r() - 0.5) * 40} cy={540 - r() * 30} rx={4 + r() * 4} ry={14 + r() * 10} fill={['#5e7b40', '#6b8a47', '#4f6a3b'][i % 3]} transform={`rotate(${(r() - 0.5) * 60} 885 545)`} />)}</g>
      </g>

      {/* bookshelf (right) packed with books */}
      <g>
        <rect x="1060" y="156" width="340" height="478" fill="#1a110a" opacity="0.4" filter="url(#f-blur10)" />
        <g filter="url(#f-wood)"><rect x="1060" y="156" width="340" height="478" fill="#5b4130" /></g>
        <rect x="1076" y="172" width="308" height="446" fill="#2c1d12" />
        {[300, 440, 580].map((y) => <g key={y}><g filter="url(#f-wood)"><rect x="1070" y={y} width="320" height="14" fill="#7b5a40" /></g><rect x="1070" y={y} width="320" height="2.4" fill="#e0bd8a" opacity="0.45" /></g>)}
        <Books x={1086} y={298} n={11} seed={2} maxH={110} />
        <Books x={1086} y={438} n={12} seed={5} maxH={108} />
        <Books x={1086} y={578} n={9} seed={9} maxH={100} />
        {/* objects: globe, boxes, archive binders */}
        <circle cx="1332" cy="250" r="28" fill="#8fb2cc" /><path d="M1312 240 q12 -12 26 0 q-4 14 -18 12z M1334 262 q10 -4 14 6 q-8 6 -14 -6z" fill="#8a965f" /><circle cx="1332" cy="250" r="28" fill="url(#g-wood-shade)" opacity="0.4" />
        <path d="M1316 280 h32 l6 10 h-44z" fill="#c9a24e" /><rect x="1328" y="290" width="8" height="8" fill="#c9a24e" />
        <rect x="1290" y="486" width="84" height="54" fill="#d9cdb4" /><rect x="1290" y="486" width="84" height="54" fill="url(#g-wood-shade)" opacity="0.5" /><rect x="1318" y="500" width="30" height="14" fill="#efe4cc" />
        <g filter="url(#f-clay)"><path d="M1196 628 h42 l-6 -36 h-30z" fill="#b3643e" /></g>
        <g filter="url(#f-leaf)">{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={1217 + (r() - 0.5) * 34} cy={578 - r() * 24} rx="12" ry="7" fill={['#5e7b40', '#4f6a3b', '#6b8a47'][i % 3]} />)}</g>
      </g>

      {/* filing cabinet */}
      <g>
        <ellipse cx="1500" cy="780" rx="110" ry="12" fill="#150e08" opacity="0.5" filter="url(#f-blur4)" />
        <g filter="url(#f-wood)"><rect x="1420" y="430" width="170" height="350" fill="#6f5038" /></g>
        <rect x="1420" y="430" width="170" height="350" fill="url(#g-wood-shade)" />
        {[0, 1, 2].map((i) => <g key={i}><rect x="1432" y={444 + i * 112} width="146" height="100" fill="#7b5a40" stroke="#2c1d12" strokeWidth="2.4" /><rect x="1472" y={494 + i * 112} width="66" height="12" rx="4" fill="#d9b25c" stroke="#7a5d22" /><rect x="1482" y={456 + i * 112} width="46" height="22" fill="#efe4cc" stroke="#b9a684" /><line x1="1488" y1="467" x2="1522" y2="467" stroke="#8f7b5c" /></g>)}
      </g>

      {/* map of the masia + cork board */}
      <g>
        <rect x="1224" y="40" width="0" height="0" />
        <rect x="1432" y="188" width="156" height="206" fill="#150e08" opacity="0.35" filter="url(#f-blur4)" transform="translate(4 8)" />
        <rect x="1428" y="184" width="156" height="206" fill="#6d4a2c" stroke="#b58c4f" strokeWidth="2" /><rect x="1438" y="194" width="136" height="186" fill="#efe6d1" />
        <g stroke="#302d27" strokeWidth="1.6" fill="none" opacity="0.75"><rect x="1454" y="216" width="104" height="116" /><line x1="1486" y1="216" x2="1486" y2="332" /><line x1="1486" y1="270" x2="1558" y2="270" /><path d="M1500 290 h40" /></g>
        <circle cx="1520" cy="248" r="5" fill="#a85c3c" /><path d="M1450 356 h112 M1450 366 h80" stroke="#8f7b5c" strokeWidth="1.6" />
        <g filter="url(#f-wood)"><rect x="196" y="380" width="320" height="224" fill="#c49c6c" /></g>
        <rect x="196" y="380" width="320" height="224" fill="none" stroke="#6f5038" strokeWidth="9" />
        {[[222, 410, 82, 64, -4], [330, 420, 90, 58, 3], [438, 404, 58, 80, -2], [246, 502, 96, 68, 2], [366, 510, 100, 64, -3]].map(([x, y, w, h, a], i) => (
          <g key={i} transform={`rotate(${a} ${x + w / 2} ${y + h / 2})`}>
            <rect x={x + 3} y={y + 4} width={w} height={h} fill="#150e08" opacity="0.3" filter="url(#f-blur4)" />
            <rect x={x} y={y} width={w} height={h} fill={['#f4efe5', '#e9dcc0', '#dfe4d8', '#f4efe5', '#efe4cc'][i]} />
            {[0, 1, 2, 3].map((l) => <line key={l} x1={x + 8} x2={x + w - 10 - l * 6} y1={y + 16 + l * 10} y2={y + 16 + l * 10} stroke="#6b5a46" strokeWidth="1.6" opacity="0.5" />)}
            <circle cx={x + w / 2} cy={y + 6} r="4.5" fill={['#c24a3a', '#3f6a78', '#d7a43c', '#c24a3a', '#5e7b40'][i]} /><circle cx={x + w / 2 - 1} cy={y + 5} r="1.4" fill="#fff" opacity="0.6" />
          </g>
        ))}
        <path d="M280 480 C 330 470 400 530 460 496" stroke="#a85c3c" strokeWidth="1.6" fill="none" opacity="0.7" />
      </g>

      {/* the desk: oak top seen from the front (HTML folders sit here) */}
      <g>
        <rect x="0" y="718" width="1600" height="30" fill="url(#g-down-shadow)" opacity="0.4" />
        <path d="M120 706 L1480 706 L1600 910 L0 910Z" fill="#a47c58" />
        <g filter="url(#f-wood)"><path d="M120 706 L1480 706 L1600 910 L0 910Z" fill="#a47c58" /></g>
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${130 + i * 20} 710 L${i * 190 - 120} 905`} stroke="#4d3524" strokeWidth="1.3" opacity="0.45" />)}
        <path d="M120 706 L1480 706 L1600 910 L0 910Z" fill="url(#g-down-shadow)" opacity="0.22" />
        <rect x="0" y="910" width="1600" height="90" fill="#4a3322" /><g filter="url(#f-wood)"><rect x="0" y="910" width="1600" height="90" fill="#4a3322" /></g>
        <rect y="910" width="1600" height="4" fill="#d0a572" opacity="0.55" /><rect y="914" width="1600" height="40" fill="url(#g-down-shadow)" opacity="0.7" />
        <path d="M120 706 L1480 706" stroke="#d6b283" strokeWidth="2" opacity="0.6" />
      </g>

      {/* desk lamp, inkwell, glasses, mug */}
      <g>
        <ellipse cx="1250" cy="760" rx="300" ry="100" fill="url(#g-glow)" opacity="0.55" />
        <ellipse cx="1274" cy="770" rx="52" ry="11" fill="#1a110a" opacity="0.7" />
        <path d="M1274 764 L1252 646 L1304 604" stroke="#2c2a25" strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M1274 764 L1252 646 L1304 604" stroke="#8a8378" strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M1280 592 L1346 570 L1358 624 L1304 644Z" fill="#59604a" stroke="#2c2a25" strokeWidth="2" />
        <ellipse cx="1330" cy="636" rx="30" ry="8" fill="#ffe2a3" /><ellipse cx="1330" cy="640" rx="16" ry="4" fill="#fff8e0" />
        <ellipse cx="1330" cy="700" rx="130" ry="30" fill="#ffe2a3" opacity="0.18" />
        <path d="M232 764 l150 -12 l22 64 l-160 14z" fill="#efe4cc" stroke="#a48e70" /><path d="M244 772 l134 -10" stroke="#a48e70" /><path d="M244 786 l140 -10" stroke="#a48e70" opacity="0.6" />
        <rect x="430" y="742" width="36" height="32" rx="5" fill="#2c2a25" /><rect x="434" y="745" width="10" height="26" fill="#fff" opacity="0.12" />
        <line x1="456" y1="742" x2="500" y2="684" stroke="#6a4c35" strokeWidth="3.4" /><path d="M500 684 l10 -16 l6 10z" fill="#e8dcc0" />
        <g transform="translate(560 770)"><ellipse cx="0" cy="12" rx="18" ry="4" fill="#150e08" opacity="0.4" /><path d="M-14 12 v-26 h28 v26z" fill="#d9cdb0" stroke="#8f7b5c" /><path d="M14 -6 q14 0 14 10 q0 10 -14 8" fill="none" stroke="#8f7b5c" strokeWidth="3" /><ellipse cx="0" cy="-14" rx="14" ry="3" fill="#5b3a22" /></g>
        <g transform="translate(150 790)" stroke="#2c2a25" strokeWidth="2.4" fill="#fff" fillOpacity="0.2"><circle cx="0" cy="0" r="14" /><circle cx="40" cy="0" r="14" /><path d="M14 -2 q6 -5 12 0" fill="none" /></g>
      </g>

      <rect width="1600" height="1000" fill="url(#vig)" />
      <rect width="1600" height="1000" filter="url(#f-grain)" opacity="0.8" />
    </Svg>
  );
}

/* ================================================================== GARDEN */
function Olive({ x, y, s, seed }: { x: number; y: number; s: number; seed: number }) {
  const q = rng(seed);
  const leaves = Array.from({ length: 260 }, () => ({
    cx: (q() - 0.5) * 440, cy: -260 - q() * 230 + Math.abs(q() - 0.5) * 120,
    rx: 14 + q() * 22, ry: 6 + q() * 9, rot: -30 + q() * 60,
    c: ['#7f8763', '#8d9470', '#6f7852', '#a3a885', '#5f6a46', '#b2b596', '#c0c4a6'][Math.floor(q() * 7)],
  }));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="30" cy="6" rx="240" ry="30" fill="#2a2a18" opacity="0.4" filter="url(#f-blur10)" />
      <path d="M-44 0 C -40 -80 -80 -120 -34 -190 C -14 -220 -64 -258 -44 -300 L -16 -296 C -20 -256 18 -226 6 -186 C 20 -226 60 -256 70 -306 L 94 -290 C 76 -240 40 -210 30 -170 C 18 -120 56 -64 44 0Z" fill="#7a6650" />
      <path d="M-44 0 C -40 -80 -80 -120 -34 -190" stroke="#2c2218" strokeWidth="4" fill="none" opacity="0.5" />
      <path d="M-20 -30 C -16 -80 -40 -130 -14 -170 M10 -20 C 14 -70 0 -110 14 -150" stroke="#2c2218" strokeWidth="2.4" fill="none" opacity="0.4" />
      <path d="M-30 -60 C -50 -100 -20 -140 -34 -170" stroke="#d1bfa0" strokeWidth="2" fill="none" opacity="0.35" />
      <g filter="url(#f-leaf)">{leaves.map((l, i) => <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill={l.c} transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} opacity="0.95" />)}</g>
    </g>
  );
}

function Lavender({ x, y, n, seed }: { x: number; y: number; n: number; seed: number }) {
  const q = rng(seed);
  return (
    <g>
      <g filter="url(#f-leaf)">{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={x + (q() - 0.5) * 120} cy={y - 8 - q() * 12} rx={22 + q() * 12} ry={9 + q() * 4} fill={['#72805a', '#808b62', '#667452'][i % 3]} />)}</g>
      {Array.from({ length: n }, (_, i) => {
        const px = x + (q() - 0.5) * 130, py = y - q() * 14, h = 36 + q() * 30, lean = (q() - 0.5) * 16;
        return (
          <g key={i}>
            <path d={`M${px} ${py} q ${lean * 0.4} ${-h * 0.5} ${lean} ${-h}`} stroke="#6f7a4c" strokeWidth="1.6" fill="none" />
            {Array.from({ length: 8 }, (_, j) => <ellipse key={j} cx={px + lean + (j % 2 ? 1.4 : -1.4)} cy={py - h + j * 3.6 - 6} rx="2.8" ry="3.6" fill={['#8e7ab5', '#7d69a8', '#a392c4'][j % 3]} />)}
          </g>
        );
      })}
    </g>
  );
}

export function GardenArt() {
  const r = rng(61);
  return (
    <Svg>
      <defs>
        <linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#86a8c4" /><stop offset="0.5" stopColor="#c9d6d0" /><stop offset="0.8" stopColor="#f2dcaa" /></linearGradient>
        <filter id="gcloud" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.005 0.012" numOctaves="6" seed="5" /><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.96  0 0 0 0 0.9  0 0 0 3 -1.3" /><feGaussianBlur stdDeviation="2" /></filter>
        <clipPath id="gwallc"><path d="M0 0 H380 V840 H0Z" /></clipPath>
        <clipPath id="gdry"><path d="M360 700 Q 900 676 1600 696 V830 H360Z" /></clipPath>
        <linearGradient id="gmeadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9a05f" /><stop offset="1" stopColor="#8f8a4f" /></linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#gsky)" />
      <rect width="1600" height="620" filter="url(#gcloud)" opacity="0.8" />
      <circle cx="1200" cy="230" r="140" fill="#fff4d0" opacity="0.4" filter="url(#f-blur24)" />

      {/* distant hills with fields */}
      <path d="M0 520 C 200 470 380 520 560 480 S 900 430 1100 480 S 1450 470 1600 500 V760 H0Z" fill="#9fb0b0" />
      <path d="M0 580 C 220 540 420 584 640 556 S 1000 520 1220 566 S 1480 560 1600 548 V780 H0Z" fill="#a9a67a" />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M0 ${560 + i * 7} C 500 ${548 + i * 7} 1000 ${572 + i * 7} 1600 ${556 + i * 7}`} stroke={['#9a9a68', '#b0a86f', '#8b9060', '#c0b27a'][i % 4]} strokeWidth={1.6 + i * 0.12} fill="none" opacity="0.7" />)}
      {Array.from({ length: 9 }, (_, i) => <g key={i} filter="url(#f-leaf)"><ellipse cx={420 + i * 130 + r() * 40} cy={604 + r() * 30} rx="10" ry={30 + r() * 22} fill={['#34402a', '#3c4a2e', '#2e3a25'][i % 3]} /></g>)}

      {/* meadow */}
      <rect y="690" width="1600" height="310" fill="url(#gmeadow)" />
      <g>{Array.from({ length: 400 }, (_, i) => { const y = 700 + Math.pow(r(), 0.8) * 300, x = r() * 1600; return <line key={i} x1={x} y1={y} x2={x + (r() - 0.5) * 5} y2={y - 5 - (y - 700) * 0.06} stroke={['#8a8548', '#7a7a3e', '#b3a465', '#6f7a3c'][i % 4]} strokeWidth={0.8 + (y - 700) / 220} />; })}</g>

      {/* dry-stone terrace wall */}
      <g clipPath="url(#gdry)"><Masonry x={360} y={680} w={1240} h={160} opts={{ seed: 5, course: 24, length: 56 }} /></g>
      <path d="M360 700 Q 900 676 1600 696" fill="none" stroke="#f3ead2" strokeWidth="3" opacity="0.5" />
      <rect x="360" y="824" width="1240" height="16" fill="url(#g-down-shadow)" opacity="0.6" />

      {/* house side wall with a door */}
      <g clipPath="url(#gwallc)">
        <Masonry x={0} y={0} w={380} h={850} opts={{ seed: 12, course: 25, length: 52 }} />
        <rect width="380" height="850" fill="url(#g-stone-shade)" opacity="0.25" />
      </g>
      <TileRoof x0={0} x1={400} yTop={0} yBottom={86} seed={4} courses={5} slopeLeft={0} slopeRight={0} />
      <rect x="0" y="80" width="410" height="14" fill="#7d3f25" /><rect x="0" y="94" width="410" height="30" fill="url(#g-down-shadow)" opacity="0.7" />
      <g>
        <path d="M110 840 V440 A70 70 0 0 1 250 440 V840Z" fill="#1b140d" />
        <path d="M120 840 V440 A60 60 0 0 1 240 440 V840Z" fill="#5d4330" />
        <g filter="url(#f-wood)"><path d="M120 840 V440 A60 60 0 0 1 240 440 V840Z" fill="#5d4330" /></g>
        {[150, 180, 210].map((x) => <line key={x} x1={x} y1="400" x2={x} y2="840" stroke="#1a0f08" strokeWidth="1.6" opacity="0.7" />)}
        <path d="M120 840 V440 A60 60 0 0 1 240 440 V840Z" fill="url(#g-wood-shade)" opacity="0.4" />
        <rect x="112" y="520" width="136" height="9" fill="#25211d" /><rect x="112" y="700" width="136" height="9" fill="#25211d" />
        <circle cx="222" cy="640" r="9" fill="#1d1a17" /><circle cx="222" cy="656" r="12" fill="none" stroke="#1d1a17" strokeWidth="3.4" />
        <rect x="100" y="840" width="160" height="12" fill="#cdbf9f" />
        <ellipse cx="180" cy="852" rx="110" ry="9" fill="#150e08" opacity="0.4" filter="url(#f-blur4)" />
      </g>
      {/* climbing jasmine */}
      {(() => { const q = rng(4); return <g>{Array.from({ length: 160 }, (_, i) => { const t = q(), lx = 270 + (q() - 0.4) * 90, ly = 160 + t * 640 + (q() - 0.5) * 20, s = 6 + q() * 7; return <path key={i} transform={`translate(${lx} ${ly}) rotate(${q() * 360})`} d={`M0 0 C ${s * 0.6} ${-s * 0.5} ${s} ${s * 0.3} 0 ${s * 1.1} C ${-s} ${s * 0.3} ${-s * 0.6} ${-s * 0.5} 0 0Z`} fill={['#3f5a34', '#4f6a3b', '#2f4a2a', '#62803f'][i % 4]} />; })}{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={250 + q() * 120} cy={200 + q() * 560} r={2 + q() * 2} fill="#fffaf0" />)}</g>; })()}

      {/* gravel path */}
      <path d="M520 1000 C 560 900 640 860 720 840 L860 840 C 840 880 800 940 840 1000Z" fill="#cdbf9f" opacity="0.9" />
      <g filter="url(#f-blur4)"><path d="M520 1000 C 560 900 640 860 720 840" stroke="#e3d7b8" strokeWidth="10" fill="none" opacity="0.6" /></g>
      {Array.from({ length: 70 }, (_, i) => <ellipse key={i} cx={600 + r() * 240} cy={850 + r() * 150} rx={2 + r() * 3} ry={1.4 + r() * 1.6} fill={['#a79a7a', '#e3d7b8', '#8f836d'][i % 3]} opacity="0.8" />)}

      {/* stone bench under the olive */}
      <g>
        <ellipse cx="1110" cy="846" rx="170" ry="12" fill="#150e08" opacity="0.5" filter="url(#f-blur4)" />
        <DressedBlock x={1020} y={770} w={190} h={20} seed={601} /><DressedBlock x={1032} y={790} w={30} h={50} seed={602} /><DressedBlock x={1170} y={790} w={30} h={50} seed={603} />
        <path d="M1050 770 q10 -26 40 -20 q18 4 24 20z" fill="#6f7a52" />
      </g>
      <Olive x={1230} y={830} s={1.18} seed={7} />
      {/* terracotta pots with herbs */}
      {[[660, 864], [780, 880]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x + 20} cy={y + 12} rx="30" ry="6" fill="#150e08" opacity="0.4" filter="url(#f-blur4)" />
          <g filter="url(#f-clay)"><path d={`M${x} ${y - 48} h40 l-6 56 h-28z`} fill="#b3643e" /><rect x={x - 4} y={y - 54} width="48" height="11" rx="2" fill="#c4764c" /></g>
          <g filter="url(#f-leaf)">{Array.from({ length: 10 }, (_, j) => <ellipse key={j} cx={x + 20 + (j - 5) * 4} cy={y - 66 - (j % 3) * 6} rx="12" ry="9" fill={['#5e7b40', '#6b8a47', '#4f6a3b'][j % 3]} />)}</g>
        </g>
      ))}
      <Lavender x={520} y={900} n={36} seed={1} />
      <Lavender x={420} y={950} n={30} seed={2} />
      <Lavender x={980} y={940} n={34} seed={3} />
      <Lavender x={1400} y={930} n={34} seed={4} />
      <Lavender x={1530} y={980} n={28} seed={5} />
      {/* rosemary + wild flowers */}
      {Array.from({ length: 60 }, (_, i) => { const x = r() * 1600, y = 900 + r() * 100; return <g key={i}><line x1={x} y1={y} x2={x + (r() - 0.5) * 6} y2={y - 22 - r() * 14} stroke="#6f7a4c" strokeWidth="1.4" /><circle cx={x} cy={y - 24} r={2.2 + r() * 1.6} fill={['#f2ede0', '#e8c552', '#d98aa0'][i % 3]} /></g>; })}
      <g strokeLinecap="round">{Array.from({ length: 130 }, (_, i) => { const x = (i / 130) * 1600 + r() * 14; return <path key={i} d={`M${x} 1000 q ${(r() - 0.5) * 12} -22 ${(r() - 0.5) * 26} ${-30 - r() * 34}`} stroke={['#8a8548', '#6f7a3c', '#a89c5c', '#5d6b34'][i % 4]} strokeWidth={1.4 + r() * 1.4} fill="none" />; })}</g>

      <rect width="1600" height="1000" fill="url(#vig)" opacity="0.6" />
      <rect width="1600" height="1000" filter="url(#f-grain)" opacity="0.7" />
    </Svg>
  );
}
