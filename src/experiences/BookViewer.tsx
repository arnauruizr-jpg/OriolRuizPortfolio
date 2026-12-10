import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from '../navigation/router';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import './book-viewer.css';

export interface PageItem { n?: string; title: string; text?: string; page?: number }
export interface Page {
  kind: 'title' | 'text' | 'quote' | 'chapter' | 'image' | 'contents' | 'end';
  eyebrow?: string; title?: string; body?: string[]; note?: string;
  img?: string; caption?: string; items?: PageItem[];
  /** Foto que omple l'espai que queda sota el text. */
  fill?: string; fillCaption?: string; fillPos?: string;
  /** Foto petita encaixada dins del text (el text l'envolta). */
  inset?: string;
  /** Petit camí il·lustrat al peu de la pàgina (etapes en ordre). */
  trail?: string[];
  /** Bloc final de la pàgina (p. ex. l'epíleg) sota el contingut principal. */
  after?: { eyebrow?: string; title?: string; body?: string };
  /** Lletra una mica més petita perquè un capítol llarg càpiga en una pàgina. */
  compact?: boolean;
  /** Botó final (p. ex. anar al despatx). */
  action?: ReactNode;
}
export interface ShelfBook { id: string; title: string; subtitle: string; tone: 'red' | 'green' | 'cream'; pages: Page[] }

function PageView({ p, n, onJump }: { p?: Page; n: number; onJump: (page: number) => void }) {
  if (!p) return <div className="bv-page bv-page--blank" />;
  let inner: ReactNode;
  if (p.kind === 'title') inner = (
    <div className="bv-title">
      {p.eyebrow ? <p className="bv-eyebrow">{p.eyebrow}</p> : null}
      <h3>{p.title}</h3>
      <span className="bv-orn" aria-hidden="true">❦</span>
      {p.note ? <p className="bv-note">{p.note}</p> : null}
    </div>
  );
  else if (p.kind === 'quote') inner = <blockquote className="bv-quote"><span className="bv-orn" aria-hidden="true">❧</span><p>«{p.body?.[0]}»</p><footer>— Oriol Ruiz</footer></blockquote>;
  else if (p.kind === 'image') inner = (
    <figure className="bv-plate">
      <span className="bv-plate__frame"><img src={p.img} alt="" loading="lazy" decoding="async" /></span>
      {p.caption ? <figcaption>{p.caption}</figcaption> : null}
    </figure>
  );
  else if (p.kind === 'contents') inner = (
    <nav className="bv-contents" aria-label={p.title}>
      <h3>{p.title}</h3>
      <ol>
        {p.items?.map((it) => (
          <li key={it.title}>
            <button type="button" onClick={() => it.page && onJump(it.page)}>
              <span className="bv-contents__n">{it.n}</span>
              <span className="bv-contents__t">{it.title}{it.text ? <small>{it.text}</small> : null}</span>
              <span className="bv-contents__dots" aria-hidden="true" />
              <span className="bv-contents__p">{it.page}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
  else inner = (
    <div className={`bv-text${p.kind === 'end' ? ' bv-text--end' : ''}${p.fill || p.trail ? ' bv-text--fill' : ''}${p.compact ? ' bv-text--compact' : ''}${p.after ? ' bv-text--after' : ''}`}>
      {p.img ? <img className="bv-vignette" src={p.img} alt="" loading="lazy" decoding="async" /> : null}
      {p.eyebrow ? <p className="bv-eyebrow">{p.eyebrow}</p> : null}
      {p.title ? <h4>{p.title}</h4> : null}
      {p.inset ? (
        <figure className="bv-inset">
          <img src={p.inset} alt="" loading="lazy" decoding="async" />
          {p.fillCaption ? <figcaption>{p.fillCaption}</figcaption> : null}
        </figure>
      ) : null}
      {p.body?.map((t, i) => <p key={i} className={i === 0 && p.kind === 'chapter' && !p.items ? 'bv-drop' : undefined}>{t}</p>)}
      {p.items ? (
        <dl className="bv-items">
          {p.items.map((it) => <div key={it.title || it.text}>{it.title ? <dt>{it.n ? <span>{it.n}</span> : null}{it.title}</dt> : null}{it.text ? <dd>{it.text}</dd> : null}</div>)}
        </dl>
      ) : null}
      {p.trail ? (
        <ol className="bv-trail" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${p.trail.length}, 1fr)` }}>
          {p.trail.map((st, i) => <li key={st}><span className="bv-trail__dot">{['I', 'II', 'III', 'IV', 'V', 'VI'][i]}</span><span className="bv-trail__t">{st}</span></li>)}
        </ol>
      ) : null}
      {p.after ? (
        <div className="bv-after">
          {p.after.eyebrow ? <p className="bv-eyebrow">{p.after.eyebrow}</p> : null}
          {p.after.title ? <h4>{p.after.title}</h4> : null}
          {p.after.body ? <p>{p.after.body}</p> : null}
        </div>
      ) : null}
      {p.action ? <div className="bv-action">{p.action}</div> : null}
      {p.fill ? (
        <figure className="bv-fill">
          <span className="bv-fill__frame"><img src={p.fill} alt="" loading="lazy" decoding="async" style={p.fillPos ? { objectPosition: p.fillPos } : undefined} /></span>
          {p.fillCaption ? <figcaption>{p.fillCaption}</figcaption> : null}
        </figure>
      ) : null}
    </div>
  );
  return <div className={`bv-page bv-page--${p.kind}`}>{inner}<span className="bv-folio" aria-hidden="true">{n}</span></div>;
}

/** Llibre obert a pantalla completa: la coberta gira i es passen els fulls. */
export default function BookViewer({ book, onClose, startPage = 0 }: { book: ShelfBook; onClose: () => void; startPage?: number }) {
  const { t } = useRouter();
  const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>('closed');
  const [spread, setSpread] = useState(0);
  const started = useRef(false);
  const [turn, setTurn] = useState<'' | 'next' | 'prev'>('');
  const [single, setSingle] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const per = single ? 1 : 2;
  const total = Math.ceil(book.pages.length / per);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const f = () => setSingle(mq.matches);
    f(); mq.addEventListener('change', f);
    if (!started.current && startPage) { started.current = true; setSpread(Math.floor(startPage / (mq.matches ? 1 : 2))); }
    const id = window.setTimeout(() => setPhase('open'), prefersReducedMotion() ? 0 : 450);
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { mq.removeEventListener('change', f); window.clearTimeout(id); document.body.style.overflow = prevOverflow; };
  }, []);

  const close = () => {
    if (prefersReducedMotion()) { onClose(); return; }
    setPhase('closing');
    window.setTimeout(onClose, 700);
  };
  const go = (d: 1 | -1) => {
    const n = spread + d;
    if (n < 0 || n >= total || turn) return;
    if (prefersReducedMotion()) { setSpread(n); return; }
    setTurn(d === 1 ? 'next' : 'prev');
    window.setTimeout(() => { setSpread(n); }, 380);
    window.setTimeout(() => setTurn(''), 760);
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  /** Salta a una pàgina (número de foli, començant per 1). */
  const jump = (folio: number) => {
    const n = Math.floor((folio - 1) / per);
    if (n === spread || turn) return;
    if (prefersReducedMotion()) { setSpread(n); return; }
    setTurn(n > spread ? 'next' : 'prev');
    window.setTimeout(() => setSpread(n), 380);
    window.setTimeout(() => setTurn(''), 760);
  };
  const a = Math.min(spread, total - 1) * per;
  return createPortal(
    <div className={`bv bv--${book.tone}`} data-phase={phase} data-turn={turn || undefined} role="dialog" aria-modal="true" aria-label={book.title}>
      <div className="bv-backdrop" onClick={close} />
      <div className="bv-stage">
        <div className="bv-book" data-single={single || undefined}>
          <div className="bv-spread">
            {single ? <PageView p={book.pages[a]} n={a + 1} onJump={jump} /> : (<>
              <PageView p={book.pages[a]} n={a + 1} onJump={jump} />
              <PageView p={book.pages[a + 1]} n={a + 2} onJump={jump} />
            </>)}
            <div className="bv-leaf" aria-hidden="true" />
          </div>
          <div className="bv-cover" aria-hidden="true">
            <div className="bv-cover__front">
              <span className="bv-cover__frame" />
              <span className="bv-cover__sub">{book.subtitle}</span>
              <span className="bv-cover__title">{book.title}</span>
              <span className="bv-cover__orn">✦</span>
              <span className="bv-cover__author">Oriol Ruiz</span>
            </div>
            <div className="bv-cover__back" />
          </div>
        </div>
        <div className="bv-controls">
          <button type="button" className="bv-btn" onClick={() => go(-1)} disabled={spread === 0} aria-label={t.ui.prevPage}>←</button>
          <span className="bv-count">{spread + 1} / {total}</span>
          <button type="button" className="bv-btn" onClick={() => go(1)} disabled={spread >= total - 1} aria-label={t.ui.nextPage}>→</button>
        </div>
        <button ref={closeRef} type="button" className="bv-close" onClick={close}>{t.ui.closeBook} ✕</button>
      </div>
    </div>,
    document.body,
  );
}
