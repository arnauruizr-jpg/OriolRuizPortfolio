import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type TouchEvent as RTE } from 'react';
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

/** Llibre obert a pantalla completa: surt volant del prestatge, la coberta gira i els fulls es passen d'un en un. */
export default function BookViewer({ book, onClose, startPage = 0 }: { book: ShelfBook; onClose: () => void; startPage?: number }) {
  const { t } = useRouter();
  const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>('closed');
  const [spread, setSpread] = useState(0);
  const started = useRef(false);
  const [turn, setTurn] = useState<{ dir: 1 | -1; to: number } | null>(null);
  const [single, setSingle] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const fly = useRef<HTMLDivElement>(null);
  const origin = useRef<DOMRect | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const measure = () => { const r = opener.current?.getBoundingClientRect(); return r && r.width > 8 && r.height > 8 && r.bottom > 0 && r.top < window.innerHeight ? r : null; };
  const per = single ? 1 : 2;
  const total = Math.ceil(book.pages.length / per);

  // el llibre surt del lloc on s'ha clicat (el prestatge o el botó)
  useLayoutEffect(() => {
    const el = document.activeElement as HTMLElement | null;
    opener.current = el && el !== document.body ? el : null;
    origin.current = measure();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const f = () => setSingle(mq.matches);
    f(); mq.addEventListener('change', f);
    if (!started.current && startPage) { started.current = true; setSpread(Math.floor(startPage / (mq.matches ? 1 : 2))); }
    const reduced = prefersReducedMotion();
    let delay = reduced ? 0 : 450;
    const w = fly.current, from = origin.current;
    const cover = w?.querySelector<HTMLElement>('.bv-cover');
    if (!reduced && w && from && cover) {
      const c = cover.getBoundingClientRect(), wr = w.getBoundingClientRect();
      const s = Math.max(0.08, Math.min(from.height / c.height, from.width / c.width));
      w.style.transformOrigin = `${c.left + c.width / 2 - wr.left}px ${c.top + c.height / 2 - wr.top}px`;
      w.dataset.fly = '';
      w.animate([
        { transform: `translate(${from.left + from.width / 2 - (c.left + c.width / 2)}px, ${from.top + from.height / 2 - (c.top + c.height / 2)}px) scale(${s}) rotate(-3deg)`, opacity: 0.4 },
        { opacity: 1, offset: 0.25 },
        { transform: 'translate(0, -14px) scale(1.02) rotate(0.4deg)', offset: 0.78 },
        { transform: 'none', opacity: 1 },
      ], { duration: 820, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'both' });
      delay = 780;
    }
    const id = window.setTimeout(() => setPhase('open'), delay);
    closeRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { mq.removeEventListener('change', f); window.clearTimeout(id); document.body.style.overflow = prevOverflow; };
  }, []);

  const closing = useRef(false);
  const close = () => {
    if (prefersReducedMotion()) { onClose(); return; }
    if (closing.current) return;
    closing.current = true;
    setTurn(null);
    setPhase('closing');
    // la coberta es tanca i el llibre torna al seu lloc
    const w = fly.current;
    window.setTimeout(() => {
      const from = measure();
      const cover = w?.querySelector<HTMLElement>('.bv-cover');
      if (!w || !cover) { onClose(); return; }
      const c = cover.getBoundingClientRect(), wr = w.getBoundingClientRect();
      w.getAnimations().forEach((a) => a.cancel());
      w.style.transformOrigin = `${c.left + c.width / 2 - wr.left}px ${c.top + c.height / 2 - wr.top}px`;
      const to = from
        ? `translate(${from.left + from.width / 2 - (c.left + c.width / 2)}px, ${from.top + from.height / 2 - (c.top + c.height / 2)}px) scale(${Math.max(0.08, Math.min(from.height / c.height, from.width / c.width))}) rotate(-3deg)`
        : 'translateY(60px) scale(0.7)';
      const a = w.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.7 }, { transform: to, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(0.5, 0, 0.75, 0.2)', fill: 'both' });
      a.onfinish = () => onClose();
    }, 900);
  };
  const flip = (n: number) => {
    if (n < 0 || n >= total || turn || phase !== 'open' || n === spread) return;
    if (prefersReducedMotion()) { setSpread(n); return; }
    setTurn({ dir: n > spread ? 1 : -1, to: n });
  };
  const go = (d: 1 | -1) => flip(spread + d);
  const endTurn = () => { if (turn) { setSpread(turn.to); setTurn(null); } };
  useEffect(() => {
    if (!turn) return;
    const id = window.setTimeout(endTurn, 2500);
    return () => window.clearTimeout(id);
  });
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  // lliscar amb el dit per passar pàgina
  const touch = useRef<number | null>(null);
  const onTouchStart = (e: RTE) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e: RTE) => {
    if (touch.current === null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  /** Salta a una pàgina (número de foli, començant per 1). */
  const jump = (folio: number) => flip(Math.floor((folio - 1) / per));

  const a = Math.min(spread, total - 1) * per;
  const P = (i: number) => <PageView p={book.pages[i]} n={i + 1} onJump={jump} />;
  // Mentre gira un full: a sota hi ha les pàgines que quedaran visibles; el full porta la pàgina actual davant i la nova darrere
  let base: ReactNode, leaf: ReactNode = null;
  if (turn) {
    const b = Math.min(turn.to, total - 1) * per;
    const side = single ? 'single' : turn.dir === 1 ? 'right' : 'left';
    let front: ReactNode, back: ReactNode;
    if (single) {
      base = turn.dir === 1 ? P(b) : P(a);
      front = turn.dir === 1 ? P(a) : P(b);
      back = <div className="bv-page bv-page--blank" />;
    } else if (turn.dir === 1) {
      base = <>{P(a)}{P(b + 1)}</>;
      front = P(a + 1); back = P(b);
    } else {
      base = <>{P(b)}{P(a + 1)}</>;
      front = P(a); back = P(b + 1);
    }
    leaf = (
      <div className={`bv-sheet bv-sheet--${side} bv-sheet--${turn.dir === 1 ? 'next' : 'prev'}`} aria-hidden="true" onAnimationEnd={(e) => { if (e.target === e.currentTarget) endTurn(); }}>
        <div className="bv-sheet__face bv-sheet__face--front">{front}<span className="bv-sheet__shade" /></div>
        <div className="bv-sheet__face bv-sheet__face--back">{back}<span className="bv-sheet__shade" /></div>
      </div>
    );
  } else {
    base = single ? P(a) : <>{P(a)}{P(a + 1)}</>;
  }
  return createPortal(
    <div className={`bv bv--${book.tone}`} data-phase={phase} data-turn={turn ? (turn.dir === 1 ? 'next' : 'prev') : undefined} role="dialog" aria-modal="true" aria-label={book.title}>
      <div className="bv-backdrop" onClick={close} />
      <div className="bv-stage">
        <div className="bv-fly" ref={fly}>
          <div className="bv-book" data-single={single || undefined} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="bv-spread">
              {base}
              {turn ? <span className={`bv-cast bv-cast--${single ? 'single' : turn.dir === 1 ? 'right' : 'left'}`} aria-hidden="true" /> : null}
              {leaf}
            </div>
            <div className="bv-cover" aria-hidden="true">
              <div className="bv-cover__front">
                <span className="bv-cover__frame" />
                <span className="bv-cover__sub">{book.subtitle}</span>
                <span className="bv-cover__title">{book.title}</span>
                <span className="bv-cover__orn">✦</span>
                <span className="bv-cover__author">Oriol Ruiz</span>
                <span className="bv-cover__light" />
              </div>
              <div className="bv-cover__back">{!single ? <div className="bv-cover__page">{P(a)}</div> : null}<span className="bv-cover__light" /></div>
            </div>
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
