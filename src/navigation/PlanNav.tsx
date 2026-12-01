import { useEffect, useId, useRef, useState } from 'react';
import { CV_FILE } from '../content';
import { useRouter } from './router';
import HousePlan from './HousePlan';
import Link from '../components/Link';
import { BASE } from '../utils/routes';

function PlanIcon() {
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true" focusable="false">
      <rect x="2" y="3" width="22" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 3v20M9 11h15" stroke="currentColor" strokeWidth="1.4" fill="none" />
      <circle cx="16" cy="17" r="2" fill="#a85c3c" />
    </svg>
  );
}

/** Botó persistent amb el plànol de la casa. */
export default function PlanNav() {
  const { t, route } = useRouter();
  const [open, setOpen] = useState(false);
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const onDown = (e: PointerEvent) => {
      if (!panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    panel.current?.querySelector<HTMLElement>('a[aria-current]')?.focus() ?? panel.current?.querySelector<HTMLElement>('a')?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [open]);

  return (
    <div className="no-print">
      <button ref={btn} type="button" className="plan-toggle" aria-expanded={open} aria-controls={id} aria-label={open ? t.ui.close : t.ui.plan} onClick={() => setOpen((o) => !o)}>
        <PlanIcon />
        <span className="plan-toggle__text" aria-hidden="true">{open ? t.ui.close : t.ui.plan}</span>
      </button>
      {open ? (
        <div className="plan-panel" id={id} ref={panel} role="dialog" aria-label={t.ui.plan}>
          <h2>{t.ui.houseName}</h2>
          <p>{t.ui.planHint}</p>
          <HousePlan onNavigate={() => setOpen(false)} />
          <div className="plan-links">
            <Link to={{ room: 'perfil' }}>{t.ui.profile}</Link>
            {CV_FILE ? <a href={BASE + CV_FILE} download>{t.ui.downloadCv}</a> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
