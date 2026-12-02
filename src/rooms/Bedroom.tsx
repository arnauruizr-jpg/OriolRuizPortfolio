import { useMemo, useRef, useState } from 'react';
import { BOOKS, PORTRAIT, VALUES } from '../content';
import type { ValueId } from '../content';
import { useRouter } from '../navigation/router';
import RoomHero from '../components/RoomHero';
import Hotspot from '../components/Hotspot';
import BookViewer, { type ShelfBook } from '../experiences/BookViewer';
import Link from '../components/Link';
import { BEDROOM_HOTSPOTS } from '../art/hotspots';
import { useReveal } from '../hooks/useReveal';
import { BASE } from '../utils/routes';
import './bedroom.css';

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

type ShelfId = 'quisoc' | 'arrels' | 'formacio';
const SHELF_IDS: ShelfId[] = ['quisoc', 'arrels', 'formacio'];
/** Posició de cada llibre pintat a la prestatgeria (marc 1600×1000). */
const HERO_BOOKS: Record<ShelfId, { x: number; w: number }> = { quisoc: { x: 1354, w: 46 }, arrels: { x: 1400, w: 44 }, formacio: { x: 1444, w: 48 } };

function useShelfBooks(): Record<ShelfId, ShelfBook> {
  const { t } = useRouter();
  return useMemo(() => ({
    quisoc: {
      id: 'quisoc', tone: 'red', title: t.ui.whoIAm, subtitle: t.ui.whoIAmSub,
      pages: [
        { kind: 'title', eyebrow: 'I', title: t.ui.whoIAm, note: t.exterior.tagline },
        { kind: 'chapter', eyebrow: t.ui.whoIAmSub, title: 'Oriol Ruiz', body: [t.about.intro[0]] },
        { kind: 'text', body: [t.about.intro[1]] },
        { kind: 'quote', body: [t.about.closing] },
      ],
    },
    arrels: {
      id: 'arrels', tone: 'green', title: t.ui.roots, subtitle: t.ui.rootsSub,
      pages: [
        { kind: 'title', eyebrow: 'II', title: t.ui.roots },
        { kind: 'chapter', eyebrow: t.ui.rootsSub, body: [t.about.roots[0]] },
        { kind: 'text', body: t.about.roots.slice(1) },
        { kind: 'text', eyebrow: t.ui.values, title: VALUES.map((v) => t.values[v].name).join(' · '), body: [t.ui.valuesHint] },
      ],
    },
    formacio: {
      id: 'formacio', tone: 'cream', title: t.ui.shelf, subtitle: t.ui.studiesSub,
      pages: [
        { kind: 'title', eyebrow: 'III', title: t.ui.myStudies },
        ...BOOKS.map((b) => ({ kind: 'chapter' as const, eyebrow: t.ui.education, title: t.books[b].title, body: t.books[b].body })),
      ],
    },
  }), [t]);
}

/** Prestatgeria gran: tres llibres drets que s'obren a pantalla completa. */
function Shelf3D({ books, onOpen }: { books: Record<ShelfId, ShelfBook>; onOpen: (id: ShelfId) => void }) {
  const { t } = useRouter();
  return (
    <div className="shelf3d">
      <div className="shelf3d__row">
        {SHELF_IDS.map((id, i) => (
          <button key={id} type="button" className={`shelf3d__book shelf3d__book--${books[id].tone}`} onClick={() => onOpen(id)} aria-label={`${t.ui.openBook}: ${books[id].title}`}>
            <span className="shelf3d__spine" aria-hidden="true" />
            <span className="shelf3d__cover" aria-hidden="true">
              <span className="shelf3d__frame" />
              <span className="shelf3d__num">{['I', 'II', 'III'][i]}</span>
              <span className="shelf3d__title">{books[id].title}</span>
              <span className="shelf3d__sub">{books[id].subtitle}</span>
            </span>
            <span className="shelf3d__pages" aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="shelf3d__board" aria-hidden="true" />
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
  const [page, setPage] = useState(0);
  const books = useShelfBooks();
  const [reading, setReading] = useState<ShelfId | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const openBookId = (id: ShelfId) => { opener.current = document.activeElement as HTMLElement; setReading(id); };
  const closeBook = () => { setReading(null); requestAnimationFrame(() => opener.current?.focus()); };
  useReveal([t]);
  const hs = BEDROOM_HOTSPOTS;

  return (
    <div className="bedroom">
      <RoomHero art={<img src={`${BASE}assets/rooms/bedroom.webp`} alt="" decoding="async" fetchPriority="high" />} eyebrow={t.rooms.habitacio.subtitle} title={t.rooms.habitacio.name} hint={t.rooms.habitacio.teaser}>
        <div className="bed-spot" aria-hidden="true" />
        <div className="bed-beam" aria-hidden="true" />
        {SHELF_IDS.map((id) => (
          <button key={id} type="button" className={`hero-book hero-book--${id}`} style={{ left: `${HERO_BOOKS[id].x / 16}%`, top: `${hs.shelf.y / 10}%`, width: `${HERO_BOOKS[id].w / 16}%`, height: `${hs.shelf.h / 10}%` }} onClick={() => openBookId(id)} aria-label={`${t.ui.openBook}: ${books[id].title}`}>
            <span className="hero-book__tag" aria-hidden="true">{books[id].title}</span>
          </button>
        ))}
        <span className="hero-books-cue" style={{ left: `${(hs.shelf.x + hs.shelf.w / 2) / 16}%`, top: `${(hs.shelf.y + hs.shelf.h) / 10}%` }} aria-hidden="true">{t.ui.openBook} ↑</span>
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

      <section id="formacio" className="section shelf-section" aria-labelledby="formacio-h">
        <div className="section-head reveal">
          <span className="eyebrow">{t.ui.whoIAm}</span>
          <h2 id="formacio-h" className="h2">{t.ui.shelfTitle}</h2>
          <p>{t.ui.shelfIntro}</p>
        </div>
        <div className="wrap reveal"><Shelf3D books={books} onOpen={openBookId} /></div>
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
      {reading ? <BookViewer book={books[reading]} onClose={closeBook} /> : null}
    </div>
  );
}
