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
        {/* Objectes afegits a la pintura: el foulard penjat a l'olivera i la maleta a la gespa */}
        <svg className="g-obj g-foulard" viewBox="0 0 110 150" aria-hidden="true" style={pct(770, 112, 100, 136)}>
          <defs>
            <linearGradient id="fo-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fd3e6" /><stop offset="0.55" stopColor="#4fa9c8" /><stop offset="1" stopColor="#2f7d9c" /></linearGradient>
            <linearGradient id="fo-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe7a8" /><stop offset="1" stopColor="#c99a3e" /></linearGradient>
          </defs>
          <path d="M4 18 C 30 8, 70 6, 106 14" fill="none" stroke="#6b5235" strokeWidth="7" strokeLinecap="round" />
          <g className="g-foulard__cloth">
            <path d="M22 16 C 40 22, 66 22, 86 15 L 74 66 C 68 92, 60 118, 54 140 C 46 116, 40 92, 34 66 Z" fill="url(#fo-a)" stroke="#256a86" strokeWidth="1.5" />
            <path d="M54 140 C 47 117, 41 93, 35 67" fill="none" stroke="#e9f7fb" strokeWidth="3" opacity="0.8" />
            <path d="M54 140 C 61 117, 67 93, 73 67" fill="none" stroke="#e9f7fb" strokeWidth="3" opacity="0.8" />
            <path d="M30 34 C 44 40, 64 40, 78 33" fill="none" stroke="#1f5b73" strokeWidth="1.2" opacity="0.5" />
            <ellipse cx="54" cy="50" rx="11" ry="8" fill="url(#fo-b)" stroke="#8a6424" strokeWidth="1.5" />
            <ellipse cx="54" cy="50" rx="5" ry="3" fill="#6d4a1a" opacity="0.6" />
          </g>
        </svg>
        <svg className="g-obj g-maleta" viewBox="0 0 150 150" aria-hidden="true" style={pct(880, 670, 115, 115)}>
          <defs>
            <linearGradient id="ma-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9864f" /><stop offset="0.6" stopColor="#9b5a2e" /><stop offset="1" stopColor="#6e3c1c" /></linearGradient>
            <radialGradient id="ma-s"><stop offset="0" stopColor="#1c2a10" stopOpacity="0.45" /><stop offset="1" stopColor="#1c2a10" stopOpacity="0" /></radialGradient>
          </defs>
          <ellipse cx="78" cy="140" rx="68" ry="9" fill="url(#ma-s)" />
          <path d="M58 38 C 58 22, 92 22, 92 38" fill="none" stroke="#4a2a12" strokeWidth="7" strokeLinecap="round" />
          <rect x="18" y="38" width="114" height="98" rx="12" fill="url(#ma-a)" stroke="#4a2a12" strokeWidth="2.5" />
          <rect x="18" y="38" width="114" height="20" rx="10" fill="#ffffff" opacity="0.12" />
          <rect x="40" y="38" width="10" height="98" fill="#5a3418" opacity="0.85" />
          <rect x="100" y="38" width="10" height="98" fill="#5a3418" opacity="0.85" />
          <rect x="38" y="80" width="14" height="10" rx="2" fill="#e7c36a" /><rect x="98" y="80" width="14" height="10" rx="2" fill="#e7c36a" />
          <g transform="rotate(-12 74 100)"><rect x="58" y="88" width="30" height="20" rx="3" fill="#f3ead2" /><path d="M62 98 h22" stroke="#c0392b" strokeWidth="3" /></g>
          <circle cx="114" cy="116" r="9" fill="#2f7d9c" opacity="0.9" /><circle cx="114" cy="116" r="4" fill="#f3ead2" />
          <rect x="22" y="128" width="8" height="10" rx="2" fill="#2b1a0c" /><rect x="120" y="128" width="8" height="10" rx="2" fill="#2b1a0c" />
        </svg>
        <div className="g-fx g-fx--muntanya" aria-hidden="true" style={pct(1330, 230, 260, 200)}><span /><span /><span /></div>
        <div className="g-fx g-fx--familia" aria-hidden="true" style={pct(200, 520, 320, 160)}>{[0, 1, 2, 3, 4].map((i) => <span key={i}>♥</span>)}</div>
        <div className="g-fx g-fx--cuina" aria-hidden="true" style={pct(1420, 470, 160, 120)}>{[0, 1, 2].map((i) => <span key={i} />)}</div>
        {GARDEN_ITEMS.map((g) => (
          <Hotspot key={g.id} x={g.x} y={g.y} w={g.w} h={g.h} label={g[lang].title} onActivate={() => play(g.id)}>
            <span className="g-tag">{g.icon} {g[lang].title}</span>
          </Hotspot>
        ))}
      </RoomHero>
        {item ? (
          <div className={`g-card${item.photo ? ' g-card--photo' : ''}`} role="dialog" aria-label={item[lang].title} key={item.id}>
            {item.photo ? <img className="g-card__photo" src={`${BASE}assets/fotos/${item.photo}.webp`} alt="" loading="lazy" /> : <span className="g-card__icon" aria-hidden="true">{item.icon}</span>}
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
                  <span className="garden-card__icon" aria-hidden="true">{g.icon}</span>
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
