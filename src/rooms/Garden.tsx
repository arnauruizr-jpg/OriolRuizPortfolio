import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { GARDEN_ITEMS } from '../content';
import { useRouter } from '../navigation/router';
import RoomHero from '../components/RoomHero';
import Hotspot from '../components/Hotspot';
import Link from '../components/Link';
import { BASE } from '../utils/routes';
import { useReveal } from '../hooks/useReveal';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import './garden.css';

const pct = (x: number, y: number, w: number, h: number) => ({ left: `${x / 16}%`, top: `${y / 10}%`, width: `${w / 16}%`, height: `${h / 10}%` });
const LEAVES = Array.from({ length: 9 }, (_, i) => ({ left: 4 + ((i * 37) % 52), delay: (i * 1.7) % 9, dur: 9 + (i % 4) * 2 }));

export default function Garden() {
  const { t, lang } = useRouter();
  const [open, setOpen] = useState<string | null>(null);
  const [fx, setFx] = useState<string | null>(null);
  const busy = useRef(false);
  useReveal([t]);
  const item = GARDEN_ITEMS.find((g) => g.id === open);

  const play = (id: string) => {
    if (busy.current) return;
    if (prefersReducedMotion()) { setOpen(id); return; }
    busy.current = true;
    setOpen(null);
    setFx(id);
    const done = () => { busy.current = false; setOpen(id); };
    if (id === 'futbol') {
      gsap.timeline({ onComplete: () => { done(); window.setTimeout(() => setFx(null), 200); } })
        .set('.g-grass', { opacity: 1 })
        .to('.g-ball', { y: '-210%', x: '-60%', rotation: -280, duration: 0.42, ease: 'power2.out' })
        .to('.g-ball', { y: '0%', x: '-120%', rotation: -520, duration: 0.38, ease: 'power2.in' })
        .to('.g-ball', { y: '-80%', x: '-150%', rotation: -620, duration: 0.22, ease: 'power1.out' })
        .to('.g-ball', { y: '0%', x: '-170%', rotation: -700, duration: 0.2, ease: 'power1.in' })
        .to('.g-ball', { x: '0%', rotation: 0, duration: 0.7, ease: 'power2.inOut' }, '+=0.25')
        .set('.g-grass', { opacity: 0 });
    } else {
      window.setTimeout(done, 900);
      window.setTimeout(() => setFx(null), 2200);
    }
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  return (
    <div className="garden" data-fx={fx ?? undefined}>
      <RoomHero art={<img src={`${BASE}assets/rooms/garden.webp`} alt="" decoding="async" fetchPriority="high" />} eyebrow={t.rooms.jardi.subtitle} title={t.rooms.jardi.name} hint={t.rooms.jardi.teaser}>
        <div className="g-leaves" aria-hidden="true">
          {LEAVES.map((l, i) => <span key={i} style={{ left: `${l.left}%`, animationDelay: `${l.delay}s`, animationDuration: `${l.dur}s` }} />)}
        </div>
        <img className="g-grass" src={`${BASE}assets/rooms/grass.png`} alt="" aria-hidden="true" style={pct(1305, 690, 96, 96)} />
        <img className="g-ball" src={`${BASE}assets/rooms/ball.png`} alt="" aria-hidden="true" style={pct(1317, 698, 72, 72)} />
        {/* Objectes pintats integrats a la il·lustració: el foulard blau de Fajmacor penjat a l'olivera i la maleta a la gespa */}
        <span className="g-obj g-foulard" aria-hidden="true" style={pct(730, 88, 152, 190)}>
          <img src={`${BASE}assets/objectes/foulard.webp`} alt="" decoding="async" />
        </span>
        <span className="g-obj g-maleta" aria-hidden="true" style={pct(878, 668, 112, 107)}>
          <span className="g-maleta__shadow" />
          <img src={`${BASE}assets/objectes/maleta.webp`} alt="" decoding="async" />
        </span>
        <div className="g-fx g-fx--muntanya" aria-hidden="true" style={pct(1330, 230, 260, 200)}><span /><span /><span /></div>
        <div className="g-fx g-fx--familia" aria-hidden="true" style={pct(200, 520, 320, 160)}>{[0, 1, 2, 3, 4].map((i) => <span key={i}>♥</span>)}</div>
        <div className="g-fx g-fx--cuina" aria-hidden="true" style={pct(1420, 470, 160, 120)}>{[0, 1, 2].map((i) => <span key={i} />)}</div>
        {GARDEN_ITEMS.map((g) => (
          <Hotspot key={g.id} className={`g-spot--${g.id}`} x={g.x} y={g.y} w={g.w} h={g.h} label={g[lang].title} onActivate={() => play(g.id)}>
            <span className="g-tag">{g[lang].title}</span>
          </Hotspot>
        ))}
      </RoomHero>
        {item ? (
          <div className={`g-card g-card--art g-card--${item.artKind}`} role="dialog" aria-label={item[lang].title} key={item.id}>
            <img className="g-card__art" src={`${BASE}assets/objectes/${item.art}.webp`} alt="" />
            <h2 className="g-card__title">{item[lang].title}</h2>
            <p className="g-card__text">{item[lang].text}</p>
            <button type="button" className="g-card__close" onClick={() => setOpen(null)} aria-label={t.ui.close}>✕</button>
          </div>
        ) : null}

      <section className="section garden-intro">
        <div className="wrap garden-intro__grid">
          <div className="garden-intro__text prose reveal">
            {t.garden.intro.map((p, i) => <p key={i} className={i === 0 ? 'lede' : undefined}>{p}</p>)}
          </div>
          <ul className="garden-cards reveal">
            {GARDEN_ITEMS.map((g) => (
              <li key={g.id}>
                <button type="button" className="garden-card" onClick={() => { window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }); window.setTimeout(() => play(g.id), 450); }}>
                  <span className={`garden-card__art garden-card__art--${g.artKind}`} aria-hidden="true"><img src={`${BASE}assets/objectes/${g.art}.webp`} alt="" loading="lazy" decoding="async" /></span>
                  <span className="garden-card__title">{g[lang].title}</span>
                  <span className="garden-card__text">{g[lang].text}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap garden-back reveal">
          <Link className="btn" to={{ room: 'casa' }} transition="leave">{t.ui.backToHall}</Link>
        </div>
      </section>
    </div>
  );
}
