import { useId, useRef, useState } from 'react';
import { BOOKS, PORTRAIT, VALUES } from '../content';
import type { BookId, ValueId } from '../content';
import { useRouter } from '../navigation/router';
import RoomHero from '../components/RoomHero';
import Hotspot from '../components/Hotspot';
import Link from '../components/Link';
import { BEDROOM_HOTSPOTS } from '../art/RoomsArt';
import { useReveal } from '../hooks/useReveal';
import { BASE } from '../utils/routes';
import './bedroom.css';

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

/** Prestatgeria interactiva: cada llibre és una etapa acadèmica. */
function Shelf({ openBook, setOpenBook }: { openBook: BookId | null; setOpenBook: (b: BookId | null) => void }) {
  const { t } = useRouter();
  const panelId = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const back = () => {
    const b = openBook;
    setOpenBook(null);
    if (b) requestAnimationFrame(() => refs.current[b]?.focus());
  };
  return (
    <div className="shelf" data-open={openBook ?? undefined}>
      <div className="shelf__unit">
        <div className="shelf__books">
          {BOOKS.map((b, i) => (
            <button
              key={b}
              ref={(el) => { refs.current[b] = el; }}
              type="button"
              className={`book book--${b}`}
              aria-expanded={openBook === b}
              aria-controls={panelId}
              onClick={() => setOpenBook(openBook === b ? null : b)}
            >
              <span className="book__num">0{i + 1}</span>
              <span className="book__spine">{t.books[b].spine}</span>
            </button>
          ))}
          <span className="book-deco book-deco--a" aria-hidden="true" />
          <span className="book-deco book-deco--b" aria-hidden="true" />
          <span className="book-deco book-deco--lean" aria-hidden="true" />
        </div>
        <div className="shelf__board" aria-hidden="true" />
      </div>
      <div id={panelId} className="book-page" role="region" aria-live="polite" aria-label={openBook ? t.books[openBook].title : t.ui.shelfHint}>
        {openBook ? (
          <div className={`book-page__inner book-page__inner--${openBook}`} key={openBook}>
            <p className="eyebrow">0{BOOKS.indexOf(openBook) + 1} · {t.ui.education}</p>
            <h3 className="h3">{t.books[openBook].title}</h3>
            {t.books[openBook].body.map((p, i) => <p key={i}>{p}</p>)}
            <button type="button" className="btn" onClick={back}>{t.ui.backToShelf}</button>
          </div>
        ) : (
          <p className="book-page__hint">{t.ui.shelfHint}</p>
        )}
      </div>
    </div>
  );
}

/** Llibreta dels valors: cinc pàgines que es passen. */
function ValuesNotebook({ page, setPage }: { page: number; setPage: (n: number) => void }) {
  const { t } = useRouter();
  const v: ValueId = VALUES[page];
  return (
    <div className="notebook">
      <div className="notebook__tabs" role="tablist" aria-label={t.ui.values}>
        {VALUES.map((id, i) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`val-tab-${id}`}
            aria-selected={i === page}
            aria-controls="val-panel"
            tabIndex={i === page ? 0 : -1}
            className="notebook__tab"
            onClick={() => setPage(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (page + 1) % VALUES.length; setPage(n); document.getElementById(`val-tab-${VALUES[n]}`)?.focus(); }
              if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (page + VALUES.length - 1) % VALUES.length; setPage(n); document.getElementById(`val-tab-${VALUES[n]}`)?.focus(); }
            }}
          >
            <span className="notebook__tab-num">0{i + 1}</span>
            <span>{t.values[id].name}</span>
          </button>
        ))}
      </div>
      <div className="notebook__spread">
        <div className="notebook__page notebook__page--left" aria-hidden="true">
          <span className="notebook__big">0{page + 1}</span>
        </div>
        <div id="val-panel" role="tabpanel" aria-labelledby={`val-tab-${v}`} className="notebook__page notebook__page--right" key={v}>
          <h3 className="notebook__name">{t.values[v].name}</h3>
          <p className="notebook__text">«{t.values[v].text}»</p>
          <div className="notebook__turn">
            <button type="button" onClick={() => setPage((page + VALUES.length - 1) % VALUES.length)} aria-label={t.values[VALUES[(page + VALUES.length - 1) % VALUES.length]].name}>←</button>
            <span>{page + 1} / {VALUES.length}</span>
            <button type="button" onClick={() => setPage((page + 1) % VALUES.length)} aria-label={t.values[VALUES[(page + 1) % VALUES.length]].name}>→</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Bedroom() {
  const { t } = useRouter();
  const [openBook, setOpenBook] = useState<BookId | null>(null);
  const [page, setPage] = useState(0);
  useReveal([t]);
  const hs = BEDROOM_HOTSPOTS;

  return (
    <div className="bedroom">
      <RoomHero art={<img src={`${BASE}assets/rooms/bedroom.webp`} alt="" decoding="async" fetchPriority="high" />} eyebrow={t.rooms.habitacio.subtitle} title={t.rooms.habitacio.name} hint={t.rooms.habitacio.teaser}>
        <Hotspot {...hs.shelf} label={t.ui.shelf} onActivate={() => scrollTo('formacio')} />
        <Hotspot {...hs.notebook} label={t.ui.values} onActivate={() => scrollTo('valors')} />
      </RoomHero>

      <section className="section intro" aria-labelledby="qui-soc">
        <div className="wrap intro__grid">
          <figure className="intro__portrait reveal">
            {PORTRAIT ? (
              <img src={BASE + PORTRAIT} alt="Oriol Ruiz" loading="lazy" />
            ) : (
              <div className="intro__arch" aria-hidden="true"><span>O</span></div>
            )}
          </figure>
          <div className="intro__text reveal">
            <p className="eyebrow">{t.ui.whoIAm}</p>
            <h2 id="qui-soc" className="h2">Oriol Ruiz</h2>
            <p className="lede">{t.about.intro[0]}</p>
            <p>{t.about.intro[1]}</p>
          </div>
        </div>
      </section>

      <section className="section section--stone roots" aria-labelledby="arrels">
        <div className="wrap roots__grid">
          <h2 id="arrels" className="h2 reveal">{t.ui.roots}</h2>
          <div className="roots__text prose reveal">
            {t.about.roots.map((p, i) => <p key={i} className={i === 0 ? 'dropcap' : undefined}>{p}</p>)}
          </div>
        </div>
      </section>

      <section id="formacio" className="section shelf-section" aria-labelledby="formacio-h">
        <div className="section-head reveal">
          <span className="eyebrow">{t.ui.education}</span>
          <h2 id="formacio-h" className="h2">{t.ui.shelf}</h2>
        </div>
        <div className="wrap reveal"><Shelf openBook={openBook} setOpenBook={setOpenBook} /></div>
      </section>

      <section id="valors" className="section values-section" aria-labelledby="valors-h">
        <div className="section-head reveal">
          <span className="eyebrow">{t.ui.whoIAm}</span>
          <h2 id="valors-h" className="h2">{t.ui.values}</h2>
          <p>{t.ui.valuesHint}</p>
        </div>
        <div className="wrap reveal"><ValuesNotebook page={page} setPage={setPage} /></div>
      </section>

      <section className="section section--dark closing on-dark">
        <div className="wrap closing__inner">
          <blockquote className="quote reveal"><p>«{t.about.closing}»</p><footer>— Oriol Ruiz</footer></blockquote>
          <div className="closing__next reveal">
            <p>{t.about.toOffice}</p>
            <Link className="btn btn--light" to={{ room: 'despatx' }} transition="enter">{t.ui.toOffice} →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
