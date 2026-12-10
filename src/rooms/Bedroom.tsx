import { useMemo, useRef, useState } from 'react';
import { BOOKS, PORTRAIT, VALUES } from '../content';
import { useRouter } from '../navigation/router';
import RoomHero from '../components/RoomHero';
import Hotspot from '../components/Hotspot';
import BookViewer, { type Page, type ShelfBook } from '../experiences/BookViewer';
import Link from '../components/Link';
import { BEDROOM_HOTSPOTS } from '../art/hotspots';
import { useReveal } from '../hooks/useReveal';
import { BASE } from '../utils/routes';
import './bedroom.css';


const foto = (n: string) => `${BASE}assets/fotos/${n}.webp`;
/** Posició dels tres llibres pintats a la prestatgeria (marc 1600×1000). */
const HERO_SHELF = { x: 1352, w: 142 };
/** Folis (començant per 1) on comença cada capítol del llibre. */
const CH = { qui: 4, arrels: 6, valors: 8, estudis: 12, epileg: 14 } as const;

function useLifeBook(): ShelfBook {
  const { t, navigate } = useRouter();
  return useMemo(() => {
    const vals = VALUES.map((v, i) => ({ n: `0${i + 1}`, title: t.values[v].name, text: t.values[v].text }));
    const [b0, b1, b2] = BOOKS;
    // Cada doble pàgina: foto gran a l'esquerra i text a la dreta (excepte l'índex). L'última pàgina és la cita.
    const pages: Page[] = [
      { kind: 'image', img: foto('oriol-pont'), caption: t.ui.capCasa },
      { kind: 'title', eyebrow: 'Oriol Ruiz', title: t.ui.whoIAm, note: t.exterior.tagline },
      {
        kind: 'contents', title: t.ui.contents, items: [
          { n: 'I', title: t.ui.whoIAm, text: t.ui.whoIAmSub, page: CH.qui },
          { n: 'II', title: t.ui.roots, text: t.ui.rootsSub, page: CH.arrels },
          { n: 'III', title: t.ui.values, page: CH.valors },
          { n: 'IV', title: t.ui.myStudies, text: t.ui.studiesSub, page: CH.estudis },
          { n: '', title: t.ui.whereNext, text: t.ui.epilogue, page: CH.epileg },
        ],
      },
      { kind: 'chapter', eyebrow: `${t.ui.chapter} I · ${t.ui.whoIAmSub}`, title: t.ui.whoIAm, body: t.about.intro, compact: true },
      { kind: 'image', img: foto('arrels-neu'), caption: t.ui.capOlivera },
      { kind: 'chapter', eyebrow: `${t.ui.chapter} II · ${t.ui.rootsSub}`, title: t.ui.roots, body: t.about.roots },
      { kind: 'image', img: foto('muntanya'), caption: t.ui.capMuntanya },
      { kind: 'text', eyebrow: `${t.ui.chapter} III`, title: t.ui.values, items: vals.slice(0, 3) },
      { kind: 'image', img: foto('oriol-perfil'), caption: t.ui.capFinestra },
      { kind: 'text', items: vals.slice(3), trail: vals.map((v) => v.title) },
      { kind: 'image', img: foto('formacio-diploma'), caption: t.ui.capPrestatgeria },
      {
        kind: 'text', eyebrow: `${t.ui.chapter} IV · ${t.ui.studiesSub}`, title: t.ui.myStudies,
        items: [{ n: '01', title: t.books[b0].title, text: t.books[b0].body.join(' ') }, { n: '02', title: t.books[b1].title, text: t.books[b1].body.join(' ') }],
      },
      { kind: 'image', img: foto('despatx-presentacio'), caption: t.ui.capDespatx },
      {
        kind: 'text', items: [{ n: '03', title: t.books[b2].title, text: t.books[b2].body.join(' ') }],
        trail: BOOKS.map((b) => t.books[b].spine),
        after: { eyebrow: t.ui.epilogue, title: t.ui.whereNext, body: t.about.toOffice },
        action: <Link className="btn btn--solid" to={{ room: 'despatx' }} transition="enter" onClick={() => document.body.style.removeProperty('overflow')}>{t.ui.toOffice} →</Link>,
      },
      { kind: 'image', img: foto('oriol-camina'), caption: t.ui.whereNext },
      { kind: 'quote', body: [t.about.closing] },
    ];
    return { id: 'llibre', tone: 'red', title: t.ui.whoIAm, subtitle: t.ui.bookSub, pages };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, navigate]);
}

/** Versió de text de tot el llibre (accessible i indexable). */
function BookText() {
  const { t } = useRouter();
  return (
    <details className="book-text">
      <summary>{t.ui.readText}</summary>
      <div className="book-text__body prose">
        <h3>{t.ui.whoIAm}</h3>
        {t.about.intro.map((p, i) => <p key={i}>{p}</p>)}
        <h3>{t.ui.roots}</h3>
        {t.about.roots.map((p, i) => <p key={i}>{p}</p>)}
        <h3>{t.ui.values}</h3>
        <dl>{VALUES.map((v) => <div key={v}><dt>{t.values[v].name}</dt><dd>{t.values[v].text}</dd></div>)}</dl>
        <h3>{t.ui.myStudies}</h3>
        {BOOKS.map((b) => <div key={b}><h4>{t.books[b].title}</h4>{t.books[b].body.map((p, i) => <p key={i}>{p}</p>)}</div>)}
        <blockquote><p>«{t.about.closing}»</p></blockquote>
      </div>
    </details>
  );
}

export default function Bedroom() {
  const { t } = useRouter();
  const book = useLifeBook();
  const [reading, setReading] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const openAt = (folio = 0) => { opener.current = document.activeElement as HTMLElement; setReading(folio ? folio - 1 : 0); };
  const closeBook = () => { setReading(null); requestAnimationFrame(() => opener.current?.focus()); };
  useReveal([t]);
  const hs = BEDROOM_HOTSPOTS;
  const chapters = (book.pages[2].items ?? []);

  return (
    <div className="bedroom">
      <RoomHero art={<img src={`${BASE}assets/rooms/bedroom.webp`} alt="" decoding="async" fetchPriority="high" />} eyebrow={t.rooms.habitacio.subtitle} title={t.rooms.habitacio.name} hint={t.rooms.habitacio.teaser}>
        <div className="bed-spot" aria-hidden="true" />
        <div className="bed-beam" aria-hidden="true" />
        <button type="button" className="hero-book" style={{ left: `${HERO_SHELF.x / 16}%`, top: `${hs.shelf.y / 10}%`, width: `${HERO_SHELF.w / 16}%`, height: `${hs.shelf.h / 10}%` }} onClick={() => openAt()} aria-label={`${t.ui.openBook}: ${book.title}`}>
          <span className="hero-book__tag" aria-hidden="true">{t.ui.openBook}</span>
        </button>
        <button type="button" className="hero-books-cue" style={{ left: `${(hs.shelf.x + hs.shelf.w / 2) / 16}%`, top: `${(hs.shelf.y + hs.shelf.h) / 10}%` }} onClick={() => openAt()}>{t.ui.openBook} ✦</button>
        <Hotspot {...hs.notebook} label={t.ui.values} onActivate={() => openAt(CH.valors)} />
      </RoomHero>

      <section id="llibre" className="section lifebook" aria-labelledby="qui-soc">
        <div className="wrap lifebook__grid">
          <div className="lifebook__shelf reveal">
            <button type="button" className="shelf3d__book shelf3d__book--red lifebook__book" onClick={() => openAt()} aria-label={`${t.ui.openBook}: ${book.title}`}>
              <span className="shelf3d__spine" aria-hidden="true" />
              <span className="shelf3d__cover" aria-hidden="true">
                <span className="shelf3d__frame" />
                <span className="lifebook__vignette" style={{ backgroundImage: `url(${foto('oriol-pont')})` }} />
                <span className="shelf3d__sub">Oriol Ruiz</span>
                <span className="shelf3d__title">{book.title}</span>
                <span className="shelf3d__num">{t.ui.bookSub}</span>
              </span>
              <span className="shelf3d__pages" aria-hidden="true" />
            </button>
            <div className="shelf3d__board" aria-hidden="true" />
          </div>
          <div className="lifebook__text reveal">
            {PORTRAIT ? <img className="lifebook__portrait" src={BASE + PORTRAIT} alt="Oriol Ruiz" loading="lazy" /> : null}
            <p className="eyebrow">{t.ui.whoIAm}</p>
            <h2 id="qui-soc" className="h2">Oriol Ruiz</h2>
            <p className="lede">{t.about.intro[0]}</p>
            <p>{t.ui.bookLead}</p>
            <ol className="lifebook__toc">
              {chapters.map((c) => (
                <li key={c.title}>
                  <button type="button" onClick={() => openAt(c.page)}>
                    <span className="n">{c.n || '·'}</span><span className="t">{c.title}</span><span className="p">{c.page}</span>
                  </button>
                </li>
              ))}
            </ol>
            <button type="button" className="btn btn--solid" onClick={() => openAt()}>{t.ui.openBook} →</button>
            <BookText />
          </div>
        </div>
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
      {reading !== null ? <BookViewer book={book} onClose={closeBook} startPage={reading} /> : null}
    </div>
  );
}
