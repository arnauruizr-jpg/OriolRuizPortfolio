import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useRouter } from '../navigation/router';
import { arrival } from '../navigation/arrival';
import { href } from '../utils/routes';
import { HALL_DOORS } from '../art/hotspots';
import { BASE } from '../utils/routes';
import { useParallax } from '../hooks/useParallax';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import './hall.css';

type Door = keyof typeof HALL_DOORS;
const ORDER: Door[] = ['habitacio', 'despatx', 'jardi'];

function box(door: Door) {
  const pts = HALL_DOORS[door];
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const poly = pts.map(([x, y]) => `${(((x - x0) / (x1 - x0)) * 100).toFixed(2)}% ${(((y - y0) / (y1 - y0)) * 100).toFixed(2)}%`).join(', ');
  return {
    style: { left: `${x0 / 16}%`, top: `${(door === 'despatx' ? 262 : y0 + 40) / 10}%`, width: `${(x1 - x0) / 16}%`, height: `${(y1 - y0) / 10}%`, clipPath: `polygon(${poly})` },
    cx: ((x0 + x1) / 2 / 1600) * 100,
    cy: ((y0 + y1) / 2 / 1000) * 100,
    labelPos: { left: `${((x0 + x1) / 2) / 16}%`, top: `${(door === 'despatx' ? 262 : y0 + 40) / 10}%` },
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
      .to(frame.current, { scale: 2.6, duration: 0.9, ease: 'power2.in' });
  };

  return (
    <div className="hall" data-active={active ?? undefined}>
      <h1 className="visually-hidden">{t.ui.houseName} — {t.ui.hall}</h1>
      <div className="stage" ref={stage}>
        <div className="stage__frame" ref={frame}>
          <div className="layer" data-depth="0.4"><img src={`${BASE}assets/hall/hall.webp`} alt="" decoding="async" fetchPriority="high" /></div>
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
              </div>
            );
          })}
        </div>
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
