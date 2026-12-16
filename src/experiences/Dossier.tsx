import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent as RKE, type ReactNode } from 'react';
import gsap from 'gsap';
import { arrival } from '../navigation/arrival';
import { EXPERIENCES } from '../content';
import type { ExperienceId, ExperienceMeta, ExperienceText, SiteContent } from '../content';
import { useRouter } from '../navigation/router';
import Link from '../components/Link';
import { durationLabel, formatPeriod, monthIndex, yearsLabel } from '../utils/dates';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { BASE } from '../utils/routes';

interface VariantProps { x: ExperienceText; e: ExperienceMeta; t: SiteContent }
interface Sheets { learn: ReactNode; figure?: ReactNode }

/** Pont entre dues etapes: d'on venia → on va portar. */
function Bridge({ from, to, toSmall, accent }: { from: string; to: string; toSmall?: string; accent?: string }) {
  return (
    <div className="bridge" aria-hidden="true">
      <span className="bridge__node">{from}{accent ? <small>{accent}</small> : null}</span>
      <span className="bridge__arrow">
        <svg viewBox="0 0 120 20"><path d="M2 10 H110 M100 3 L112 10 L100 17" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      </span>
      <span className="bridge__node bridge__node--to">{to}{toSmall ? <small>{toSmall}</small> : null}</span>
    </div>
  );
}

/** Icones de traç per a les targetes «Què em va aportar?» del menjador (en el mateix ordre que els aprenentatges). */
const ICONS: ReactNode[] = [
  // entorn educatiu: llibre obert
  <g key="a" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 8c4-1.5 8-1.5 12 1v16c-4-2.5-8-2.5-12-1z" /><path d="M28 8c-4-1.5-8-1.5-12 1v16c4-2.5 8-2.5 12-1z" /></g>,
  // acompanyament: dues mans
  <g key="b" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="9" r="3.2" /><circle cx="22" cy="12" r="2.4" /><path d="M5 26c0-5 2.7-8.5 6-8.5s6 3.5 6 8.5" /><path d="M17.5 26c.3-3.6 2-6 4.5-6s4.2 2.4 4.5 6" /></g>,
  // convivència: bafarades
  <g key="c" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 7h15v9H10l-4 3.5V16H4z" /><path d="M13 19.5V21h9l4 3.5V21h2v-9h-6" /></g>,
  // paciència i observació: ull
  <g key="d" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16z" strokeLinejoin="round" /><circle cx="16" cy="16" r="4" /></g>,
  // treball coordinat: tres persones
  <g key="e" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="16" cy="9" r="3" /><circle cx="7.5" cy="12" r="2.4" /><circle cx="24.5" cy="12" r="2.4" /><path d="M10.5 25c0-4 2.5-7 5.5-7s5.5 3 5.5 7" /><path d="M3 24c0-3 2-5 4.5-5 1 0 2 .3 2.7 1" /><path d="M29 24c0-3-2-5-4.5-5-1 0-2 .3-2.7 1" /></g>,
  // actitud propera: cor
  <g key="f" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M16 26S5 19.5 5 12.2C5 9 7.4 6.5 10.4 6.5c2.4 0 4.2 1.4 5.6 3.5 1.4-2.1 3.2-3.5 5.6-3.5 3 0 5.4 2.5 5.4 5.7C27 19.5 16 26 16 26z" /></g>,
];

/** Imatge que acompanya el text del context (sota el text). */
const VISUAL: Partial<Record<ExperienceId, { src: string; cap?: string; pos?: string }>> = {
  esplai: { src: 'esplai-grup', pos: 'center 30%' },
  menjador: { src: 'menjador', cap: 'capMenjador' },
  nexes: { src: 'nexes', cap: 'capNexes' },
  masia: { src: 'masia', cap: 'capMasia' },
};

/** Esplai: àlbum documental amb notes enganxades. */
function esplai({ x, t }: VariantProps): Sheets {
  return {
    learn: (
      <ul className="stickers">
        {x.learnings.map((l, i) => <li key={i} style={{ ['--r' as string]: `${[-2.5, 1.8, -1, 2.4, -1.8][i % 5]}deg` }}>{l}</li>)}
      </ul>
    ),
    figure: <Bridge from={x.role} accent="2017" to={t.books.integracio.title} toSmall={t.books.integracio.spine} />,
  };
}

/** Menjador: llibreta escolar pautada + coincidència amb l'esplai. */
function menjador({ x, t, e }: VariantProps): Sheets {
  const esplaiMeta = EXPERIENCES.find((m) => m.id === 'esplai')!;
  const span = (a: string, b: string) => ({ left: `${((+a.slice(0, 4) - 2017) * 12 + +a.slice(5) - 1) / 84 * 100}%`, width: `${(((+b.slice(0, 4) - 2017) * 12 + +b.slice(5)) - ((+a.slice(0, 4) - 2017) * 12 + +a.slice(5) - 1)) / 84 * 100}%` });
  return {
    learn: (
      <ul className="lcards">
        {x.learnings.map((l, i) => (
          <li key={i} className="lcard">
            <span className="lcard__icon" aria-hidden="true"><svg viewBox="0 0 32 32">{ICONS[i % ICONS.length]}</svg></span>
            <span className="lcard__n" aria-hidden="true">0{i + 1}</span>
            <span className="lcard__t">{l}</span>
          </li>
        ))}
      </ul>
    ),
    figure: (
      <figure className="overlap" aria-label={x.significance}>
        <div className="overlap__row"><span className="overlap__name">{t.experiences.esplai.role}</span><span className="overlap__track"><span className="overlap__bar overlap__bar--a" style={span(esplaiMeta.start, esplaiMeta.end!)} /></span></div>
        <div className="overlap__row"><span className="overlap__name">{x.role}</span><span className="overlap__track"><span className="overlap__bar overlap__bar--b" style={span(e.start, e.end!)} /></span></div>
        <div className="overlap__scale" aria-hidden="true">{[2017, 2018, 2019, 2020, 2021, 2022, 2023].map((y) => <span key={y}>{y}</span>)}</div>
      </figure>
    ),
  };
}

/** Nexes: quadern de camp, de la formació a la intervenció. */
function nexes({ x, t }: VariantProps): Sheets {
  return {
    learn: <ol className="field__notes">{x.learnings.map((l, i) => <li key={i}>{l}</li>)}</ol>,
    figure: <Bridge from={t.books.integracio.title} accent={t.books.integracio.spine} to={x.programme?.split(' · ')[0] ?? ''} toSmall={x.organization} />,
  };
}

/** La Masia: experiència protagonista i convergència de les etapes. */
function masia({ x, t }: VariantProps): Sheets {
  const strands = [
    { label: t.experiences.esplai.role, year: '2017' },
    { label: t.experiences.menjador.role, year: '2021' },
    { label: t.books.antropologia.spine, year: '' },
    { label: t.books.integracio.spine, year: '' },
    { label: `${t.experiences.nexes.programme?.split(' · ')[0]} · ${t.experiences.nexes.organization}`, year: '2024' },
  ];
  return {
    learn: (
      <ol className="lcards lcards--plain">
        {x.learnings.map((l, i) => (
          <li key={i} className="lcard"><span className="lcard__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span className="lcard__t">{l}</span></li>
        ))}
      </ol>
    ),
    figure: (
      <figure className="converge">
        <div className="converge__grid">
          <ul className="converge__strands">
            {strands.map((s, i) => <li key={i}>{s.year ? <span className="converge__year">{s.year}</span> : null}{s.label}</li>)}
          </ul>
          <svg className="converge__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {strands.map((_, i) => <path key={i} d={`M0 ${10 + i * 20} C 50 ${10 + i * 20}, 50 50, 100 50`} fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />)}
          </svg>
          <div className="converge__target">{x.workplace?.split(' · ')[0]}<span>{x.organization}</span></div>
        </div>
        <figcaption>{x.significance}</figcaption>
      </figure>
    ),
  };
}

const VARIANTS: Record<ExperienceId, (p: VariantProps) => Sheets> = { esplai, menjador, nexes, masia };

/** Línia 2017–2026 amb totes les etapes i aquesta destacada. */
function MiniTimeline({ id, t }: { id: ExperienceId; t: SiteContent }) {
  const Y0 = 2017, Y1 = 2027, total = (Y1 - Y0) * 12;
  const pos = (ym: string) => (monthIndex(ym, Y0) / total) * 100;
  return (
    <figure className="minitl" aria-hidden="true">
      <figcaption className="dossier__h">{t.ui.onTimeline}</figcaption>
      <div className="minitl__label">
        {(() => { const m = EXPERIENCES.find((q) => q.id === id)!; const l = pos(m.start); const r = m.end ? pos(m.end) : 100; const c = (l + r) / 2;
          return <span className="minitl__tag2" style={c > 62 ? { right: `${100 - r}%` } : c < 30 ? { left: `${l}%` } : { left: `${c}%`, transform: 'translateX(-50%)' }}>{t.experiences[id].role}</span>; })()}
      </div>
      <div className="minitl__track">
        {EXPERIENCES.map((m, i) => {
          const l = pos(m.start), r = m.end ? pos(m.end) + 100 / total : 100;
          return (
            <span key={m.id} className={`minitl__bar${m.id === id ? ' is-this' : ''}${m.end ? '' : ' is-open'}`} style={{ left: `${l}%`, width: `${r - l}%`, top: `${[0, 1, 0, 1][i] * 12}px` }} />
          );
        })}
      </div>
      <div className="minitl__scale">{[2017, 2019, 2021, 2023, 2025].map((y) => <span key={y} style={{ left: `${((y - Y0) / (Y1 - Y0)) * 100}%` }}>{y}</span>)}</div>
    </figure>
  );
}

/** Camí de les quatre etapes: d'on ve i cap a on porta aquesta. */
function Journey({ id, t }: { id: ExperienceId; t: SiteContent }) {
  const here = EXPERIENCES.findIndex((m) => m.id === id);
  return (
    <ol className="journey" aria-label={t.ui.files}>
      {EXPERIENCES.map((m, i) => (
        <li key={m.id} className={i === here ? 'is-here' : i < here ? 'is-past' : 'is-next'}>
          <span className="journey__dot" aria-hidden="true" />
          <span className="journey__year">{m.start.slice(0, 4)}</span>
          <span className="journey__role">{t.experiences[m.id].role}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Dossier({ id }: { id: ExperienceId }) {
  const { t, lang, navigate } = useRouter();
  const reduced = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const idx = EXPERIENCES.findIndex((e) => e.id === id);
  const e = EXPERIENCES[idx];
  const x = t.experiences[id];
  const prev = EXPERIENCES[idx - 1];
  const next = EXPERIENCES[idx + 1];
  const dialog = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>(reduced ? 'open' : 'closed');
  const [tab, setTab] = useState(0);
  const closingRef = useRef(false);
  const close = () => {
    const back = () => navigate({ room: 'despatx' }, { transition: 'none', keepScroll: true });
    if (reduced) { back(); return; }
    if (closingRef.current) return;
    closingRef.current = true;
    setPhase('closing');
    // la coberta es tanca i la carpeta torna volant al seu lloc de la taula
    window.setTimeout(() => {
      const d = dialog.current;
      const cover = d?.querySelector<HTMLElement>('.dossier__cover');
      const folder = Array.from(document.querySelectorAll<HTMLElement>(`.folder--${id}`)).find((f) => f.getBoundingClientRect().width > 0);
      if (!d || !cover || !folder) { back(); return; }
      const c = cover.getBoundingClientRect(), dr = d.getBoundingClientRect(), to = folder.getBoundingClientRect();
      gsap.set(d, { transformOrigin: `${((c.left + c.width / 2 - dr.left) / dr.width) * 100}% ${((c.top + c.height / 2 - dr.top) / dr.height) * 100}%` });
      gsap.to('.dossier-backdrop', { opacity: 0, duration: 0.45, ease: 'power1.out' });
      gsap.to(d, {
        x: to.left + to.width / 2 - (c.left + c.width / 2), y: to.top + to.height / 2 - (c.top + c.height / 2),
        scale: Math.min(to.width / c.width, 1), rotateX: 48, duration: 0.5, ease: 'power3.in', onComplete: back,
      });
      gsap.to(d, { opacity: 0, duration: 0.12, delay: 0.4 });
    }, 760);
  };

  // L'expedient surt volant des de la carpeta de la taula i la coberta s'obre
  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d || reduced) return;
    setPhase('closed');
    closingRef.current = false;
    const from = arrival.folderRect;
    arrival.folderRect = null;
    const cover = d.querySelector<HTMLElement>('.dossier__cover');
    let tw: gsap.core.Tween | null = null;
    if (from && cover) {
      const c = cover.getBoundingClientRect();
      const dr = d.getBoundingClientRect();
      const s = Math.min(from.width / c.width, 1);
      const ox = ((c.left + c.width / 2 - dr.left) / dr.width) * 100;
      const oy = ((c.top + c.height / 2 - dr.top) / dr.height) * 100;
      tw = gsap.fromTo(d,
        { transformOrigin: `${ox}% ${oy}%`, x: from.left + from.width / 2 - (c.left + c.width / 2), y: from.top + from.height / 2 - (c.top + c.height / 2), scale: s, rotateX: 48, opacity: 0.9 },
        { x: 0, y: 0, scale: 1, rotateX: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' });
    } else {
      tw = gsap.fromTo(d, { y: 30, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
    const t1 = window.setTimeout(() => setPhase('open'), from ? 720 : 320);
    return () => { tw?.kill(); window.clearTimeout(t1); };
  }, [id, reduced]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const opener = document.activeElement as HTMLElement | null;
    return () => {
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    setTab(0);
    heading.current?.focus({ preventScroll: true });
    panel.current?.scrollTo(0, 0);
    dialog.current?.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') { ev.preventDefault(); close(); }
      if (ev.key === 'Tab' && dialog.current) {
        const f = Array.from(dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]'));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, lang]);

  useEffect(() => { dialog.current?.querySelector('.dossier__sheets')?.scrollTo(0, 0); }, [tab]);
  const sheets = VARIANTS[id]({ x, e, t });
  const visual = VISUAL[id];
  const duration = durationLabel(e, t.ui);
  const TABS = [
    { k: 'context', label: t.ui.tabContext },
    { k: 'learn', label: t.ui.tabLearn },
    { k: 'sense', label: t.ui.tabSense },
  ] as const;
  const onTabKey = (ev: RKE, i: number) => {
    const n = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : ev.key === 'ArrowLeft' || ev.key === 'ArrowUp' ? -1 : 0;
    if (!n) return;
    ev.preventDefault();
    const j = (i + n + TABS.length) % TABS.length;
    setTab(j);
    dialog.current?.querySelectorAll<HTMLElement>('.dossier__tab')[j]?.focus();
  };
  return (
    <div className="dossier-layer">
      <div className="dossier-backdrop" onClick={close} aria-hidden="true" />
      <div
        className={`dossier dossier--${id}`}
        data-phase={phase}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        ref={dialog}
        key={id}
      >
        <div className="dossier__spread">
          <div className="dossier__left">
            <div className="dossier__bar">
              <button type="button" className="dossier__close" onClick={close}>← {t.ui.backToOffice}</button>
              <span className="dossier__years">{t.ui.fileOf} {String(idx + 1).padStart(2, '0')} / {String(EXPERIENCES.length).padStart(2, '0')}</span>
            </div>
            <header className="dossier__head">
              <p className="eyebrow">{x.stage}{e.end === null ? ` · ${t.ui.current}` : ''}</p>
              <h2 id="dossier-title" ref={heading} tabIndex={-1} className="dossier__title">{x.narrativeTitle}</h2>
              <p className="dossier__role">{x.role}</p>
              <dl className="dossier__meta">
                <div><dt>{t.ui.organization}</dt><dd>{x.organization}</dd></div>
                {x.programme ? <div><dt>{t.ui.programme}</dt><dd>{x.programme}</dd></div> : null}
                {x.workplace ? <div><dt>{t.ui.workplace}</dt><dd>{x.workplace}</dd></div> : null}
                <div><dt>{t.ui.place}</dt><dd>{x.place}</dd></div>
                <div><dt>{t.ui.period}</dt><dd>{formatPeriod(e, lang, t.ui.present)}</dd></div>
                <div><dt>{t.ui.duration}</dt><dd>{duration ?? `${t.ui.ongoing} · ${yearsLabel(e, t.ui.present)}`}</dd></div>
                <div><dt>{t.ui.field}</dt><dd>{x.field}</dd></div>
                <div><dt>{t.ui.people}</dt><dd>{x.people}</dd></div>
              </dl>
            </header>
            <MiniTimeline id={id} t={t} />
            <blockquote className="dossier__pull">
              <span className="dossier__h">{t.ui.inShort}</span>
              <p>{x.quote ? `«${x.quote}»` : x.significance}</p>
            </blockquote>
          </div>
          <article className="dossier__right" ref={panel} data-tab={TABS[tab].k}>
            <div className="dossier__tabs" role="tablist" aria-label={t.ui.tabsLabel}>
              {TABS.map((tb, i) => (
                <button
                  key={tb.k}
                  type="button"
                  role="tab"
                  id={`tab-${tb.k}`}
                  aria-controls={`sheet-${tb.k}`}
                  aria-selected={tab === i}
                  tabIndex={tab === i ? 0 : -1}
                  className="dossier__tab"
                  onClick={() => setTab(i)}
                  onKeyDown={(ev) => onTabKey(ev, i)}
                >
                  <span className="dossier__tab-n">0{i + 1}</span>{tb.label}
                </button>
              ))}
            </div>
            <div className="dossier__sheets" tabIndex={0} role="region" aria-label={TABS[tab].label}>
              <section className="dossier__sheet" id="sheet-context" role="tabpanel" aria-labelledby="tab-context" data-on={tab === 0}>
                <h3 className="dossier__h">{t.ui.tabContext}</h3>
                <div className="dossier__context prose">
                  {x.context.map((p, i) => <p key={i} className={i === 0 ? 'dossier__lead' : undefined}>{p}</p>)}
                </div>
                {visual ? (
                  <figure className={`dossier__photo dossier__photo--${id}`}>
                    <img src={`${BASE}assets/fotos/${visual.src}.webp`} alt="" loading="lazy" style={visual.pos ? { objectPosition: visual.pos } : undefined} />
                    {visual.cap ? <figcaption>{t.ui[visual.cap]}</figcaption> : null}
                  </figure>
                ) : null}
              </section>
              <section className="dossier__sheet" id="sheet-learn" role="tabpanel" aria-labelledby="tab-learn" data-on={tab === 1}>
                <h3 className="dossier__h">{x.learningsTitle}</h3>
                {sheets.learn}
              </section>
              <section className="dossier__sheet" id="sheet-sense" role="tabpanel" aria-labelledby="tab-sense" data-on={tab === 2}>
                <h3 className="dossier__h">{t.ui.significance}</h3>
                {sheets.figure}
                {id !== 'masia' ? <Journey id={id} t={t} /> : null}
                <div className="dossier__skills">
                  <h3 className="dossier__h">{t.ui.skills}</h3>
                  <ul>{e.competencies.map((c) => <li key={c}>{t.competencies[c]}</li>)}</ul>
                </div>
              </section>
            </div>
            <div className="dossier__pager">
              {tab < TABS.length - 1 ? (
                <button type="button" className="dossier__more" onClick={() => setTab(tab + 1)}>{TABS[tab + 1].label} →</button>
              ) : null}
            </div>
            <nav className="dossier__nav" aria-label={t.ui.files}>
              {prev ? <Link to={{ room: 'expedient', id: prev.id }} transition="none" className="dossier__navlink">← {t.ui.prev}<span>{t.experiences[prev.id].role}</span></Link> : <span />}
              {next ? <Link to={{ room: 'expedient', id: next.id }} transition="none" className="dossier__navlink dossier__navlink--next">{t.ui.next} →<span>{t.experiences[next.id].role}</span></Link> : <span />}
            </nav>
          </article>
        </div>
        {!reduced ? (
          <div className="dossier__cover" aria-hidden="true">
            <div className="dossier__cover-front">
              <span className="dossier__label">
                <span className="dossier__label-years">{yearsLabel(e, t.ui.present)}</span>
                <span className="dossier__label-title">{x.narrativeTitle}</span>
                <span className="dossier__label-role">{x.role}</span>
              </span>
              <span className="dossier__band" />
            </div>
            <div className="dossier__cover-back" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
