import { useState } from 'react';
import { GARDEN_ITEMS } from '../content';
import { useRouter } from '../navigation/router';
import RoomHero from '../components/RoomHero';
import Hotspot from '../components/Hotspot';
import Link from '../components/Link';
import { BASE } from '../utils/routes';
import { useReveal } from '../hooks/useReveal';
import './garden.css';

export default function Garden() {
  const { t, lang } = useRouter();
  const [open, setOpen] = useState<string | null>(null);
  useReveal([t]);
  const item = GARDEN_ITEMS.find((g) => g.id === open);

  return (
    <div className="garden">
      <RoomHero art={<img src={`${BASE}assets/rooms/garden.webp`} alt="" decoding="async" fetchPriority="high" />} eyebrow={t.rooms.jardi.subtitle} title={t.rooms.jardi.name} hint={t.rooms.jardi.teaser}>
        {GARDEN_ITEMS.map((g) => (
          <Hotspot key={g.id} x={g.x} y={g.y} w={g.w} h={g.h} label={g[lang].title} onActivate={() => setOpen(g.id)} />
        ))}
      </RoomHero>

      <section className="section garden-intro">
        <div className="wrap garden-intro__grid">
          <div className="garden-intro__text prose reveal">
            {t.garden.intro.map((p, i) => <p key={i} className={i === 0 ? 'lede' : undefined}>{p}</p>)}
          </div>
          {GARDEN_ITEMS.length ? (
            <ul className="garden-items reveal">
              {GARDEN_ITEMS.map((g) => (
                <li key={g.id}>
                  <button type="button" aria-expanded={open === g.id} onClick={() => setOpen(open === g.id ? null : g.id)}>{g[lang].title}</button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {item ? (
          <div className="wrap garden-note" role="region" aria-live="polite" aria-label={item[lang].title}>
            <h2 className="h3">{item[lang].title}</h2>
            <p>{item[lang].text}</p>
          </div>
        ) : null}
        <div className="wrap garden-back reveal">
          <Link className="btn" to={{ room: 'casa' }} transition="leave">{t.ui.backToHall}</Link>
        </div>
      </section>
    </div>
  );
}
