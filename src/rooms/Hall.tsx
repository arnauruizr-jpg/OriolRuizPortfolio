import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useRouter } from '../navigation/router';
import { arrival } from '../navigation/arrival';
import { href } from '../utils/routes';
import { HALL_DOORS, hallDoorPath } from '../art/hotspots';
import { BASE } from '../utils/routes';
import { useParallax } from '../hooks/useParallax';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import './hall.css';

type Door = keyof typeof HALL_DOORS;
const ORDER: Door[] = ['habitacio', 'despatx', 'jardi'];
/** Partícules de pols dins la llum: [x%, y%, retard s, durada s] */
const MOTES: [number, number, number, number][] = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => { const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); };
  return [+(r(1) * 100).toFixed(1), +(25 + r(2) * 60).toFixed(1), +(r(3) * 9).toFixed(1), +(9 + r(4) * 8).toFixed(1)];
});

function box(door: Door) {
  const pts = HALL_DOORS[door];
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const poly = pts.map(([x, y]) => `${(((x - x0) / (x1 - x0)) * 100).toFixed(2)}% ${(((y - y0) / (y1 - y0)) * 100).toFixed(2)}%`).join(', ');
  return {
    style: { left: `${x0 / 16}%`, top: `${y0 / 10}%`, width: `${(x1 - x0) / 16}%`, height: `${(y1 - y0) / 10}%`, clipPath: `polygon(${poly})` },
    cx: ((x0 + x1) / 2 / 1600) * 100,
    cy: ((y0 + y1) / 2 / 1000) * 100,
    labelPos: { left: `${((x0 + x1) / 2) / 16}%`, top: `${(y0 - 6) / 10}%` },
  };
}

export default function Hall() {
  const { t, lang, navigate } = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Door | null>(null);
  const [going, setGoing] = useState<Door | null>(null);
  useParallax(stage, 10);

  // Arribada des de la porta principal: la llum del llindar s'esvaeix
  useEffect(() => {
    if (arrival.fromDoor && !prefersReducedMotion()) {
      gsap.fromTo(frame.current, { scale: 1.18, filter: 'brightness(1.6)' }, { scale: 1, filter: 'brightness(1)', duration: 1.4, ease: 'power2.out', clearProps: 'filter' });
    }
    arrival.fromDoor = false;
  }, []);

  const enter = (door: Door) => {
    if (going) return;
    if (prefersReducedMotion()) { navigate({ room: door }, { transition: 'none' }); return; }
    setGoing(door);
    setActive(door);
    const b = box(door);
    gsap.timeline({ onComplete: () => navigate({ room: door }, { transition: 'enter' }) })
      .set(frame.current, { transformOrigin: `${b.cx}% ${b.cy}%` })
      .to(`.hall-glow-door--${door}`, { opacity: 1, scale: 1.04, duration: 0.5, ease: 'power2.out' }, 0)
      .to(frame.current, { scale: 1.08, duration: 0.45, ease: 'power1.out' }, 0)
      .to(frame.current, { scale: 3.2, duration: 0.95, ease: 'power3.in' }, 0.4)
      .to('.hall-flash', { opacity: 1, duration: 0.4, ease: 'power1.in' }, 1.0);
  };

  return (
    <div className="hall" data-active={active ?? undefined}>
      <h1 className="visually-hidden">{t.ui.houseName} — {t.ui.hall}</h1>
      <div className="stage" ref={stage}>
        <div className="stage__frame" ref={frame}>
          <div className="layer" data-depth="0.4"><img src={`${BASE}assets/hall/hall.webp`} alt="" decoding="async" fetchPriority="high" /></div>
          <div className="hall-rays" aria-hidden="true" />
          <div className="hall-motes" aria-hidden="true">
            {MOTES.map((m, i) => <span key={i} style={{ left: `${m[0]}%`, top: `${m[1]}%`, animationDelay: `${m[2]}s`, animationDuration: `${m[3]}s` }} />)}
          </div>
          <svg className="hall-glows" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <filter id="hall-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14" /></filter>
              <filter id="hall-blur-s" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3" /></filter>
              <radialGradient id="hall-fill" cx="50%" cy="72%" r="65%">
                <stop offset="0" stopColor="#ffecbe" stopOpacity="0.42" />
                <stop offset="1" stopColor="#ffecbe" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hall-floor"><stop offset="0" stopColor="#ffe29a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffe29a" stopOpacity="0" /></radialGradient>
            </defs>
            {ORDER.map((door, i) => {
              const d = hallDoorPath(HALL_DOORS[door]);
              const o = hallDoorPath(HALL_DOORS[door], false);
              const xs = HALL_DOORS[door].map((p) => p[0]);
              const x0 = Math.min(...xs), x1 = Math.max(...xs);
              return (
                <g key={door} className={`hall-glow-door hall-glow-door--${door}`} data-on={active === door} style={{ animationDelay: `${i * 0.8}s` }}>
                  <ellipse className="hall-glow-door__floor" cx={(x0 + x1) / 2} cy={822} rx={(x1 - x0) * 0.62} ry={34} fill="url(#hall-floor)" />
                  <path className="hall-glow-door__fill" d={d} fill="url(#hall-fill)" />
                  <path className="hall-glow-door__halo" d={o} fill="none" stroke="#ffd27e" strokeWidth="16" filter="url(#hall-blur)" />
                  <path className="hall-glow-door__soft" d={o} fill="none" stroke="#ffe3a6" strokeWidth="5" filter="url(#hall-blur-s)" />
                  <path className="hall-glow-door__line" d={o} fill="none" stroke="#fff1cc" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                </g>
              );
            })}
          </svg>
          {ORDER.map((door) => {
            const b = box(door);
            return (
              <a
                key={door}
                className={`hall-door hall-door--${door}`}
                href={href(lang, { room: door })}
                style={b.style}
                aria-label={`${t.rooms[door].name} — ${t.rooms[door].subtitle}. ${t.rooms[door].teaser}`}
                onMouseEnter={() => setActive(door)}
                onMouseLeave={() => !going && setActive(null)}
                onFocus={() => setActive(door)}
                onBlur={() => !going && setActive(null)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  enter(door);
                }}
              />
            );
          })}
          {ORDER.map((door) => {
            const b = box(door);
            return (
              <div key={door} className={`hall-label hall-label--${door}`} style={b.labelPos} aria-hidden="true" data-on={active === door}>
                <span className="hall-label__name">{t.rooms[door].name}</span>
                <span className="hall-label__sub">{t.rooms[door].subtitle}</span>
                <span className="hall-label__teaser">{t.rooms[door].teaser}</span>
                <span className="hall-label__go">{t.ui.enterRoom} →</span>
              </div>
            );
          })}
        </div>
        <div className="hall-flash" aria-hidden="true" />
      </div>

      {/* Directori de les estances (també serveix com a navegació alternativa accessible) */}
      <nav className="hall-directory" aria-label={t.ui.plan}>
        <ol>
          {ORDER.map((door, i) => (
            <li key={door}>
              <a
                href={href(lang, { room: door })}
                data-on={active === door}
                onMouseEnter={() => setActive(door)}
                onMouseLeave={() => !going && setActive(null)}
                onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); enter(door); }}
                tabIndex={-1}
                aria-hidden="true"
              >
                <span className="num">0{i + 1}</span>
                <span className="name">{t.rooms[door].name}</span>
                <span className="sub">{t.rooms[door].subtitle}</span>
                <span className="teaser">{t.rooms[door].teaser}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
