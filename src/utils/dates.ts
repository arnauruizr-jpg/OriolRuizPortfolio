import type { ExperienceMeta, Lang } from '../content';

const monthFmt = (lang: Lang) => new Intl.DateTimeFormat(lang === 'ca' ? 'ca-ES' : 'es-ES', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export function formatMonth(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number);
  const s = monthFmt(lang).format(new Date(Date.UTC(y, m - 1, 1)));
  // "de setembre de 2017" → "setembre de 2017"; majúscula inicial
  const clean = s.replace(/^de /, '');
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export function formatPeriod(e: ExperienceMeta, lang: Lang, presentLabel: string): string {
  return `${formatMonth(e.start, lang)} — ${e.end ? formatMonth(e.end, lang) : presentLabel}`;
}

export const yearsLabel = (e: ExperienceMeta, present: string) =>
  `${e.start.slice(0, 4)}–${e.end ? e.end.slice(0, 4) : present}`;

/** Mesos des de gener de l'any inicial. */
export const monthIndex = (ym: string, startYear: number) => {
  const [y, m] = ym.split('-').map(Number);
  return (y - startYear) * 12 + (m - 1);
};

export function nowYM(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** Durada d'una etapa tancada, comptant els mesos inclosos ("6 anys i 4 mesos"). */
export function durationLabel(e: ExperienceMeta, u: Record<string, string>): string | null {
  if (!e.end) return null;
  const n = monthIndex(e.end, 2000) - monthIndex(e.start, 2000) + 1;
  const y = Math.floor(n / 12), m = n % 12;
  const ys = y ? `${y} ${y === 1 ? u.year : u.years}` : '';
  const ms = m ? `${m} ${m === 1 ? u.month : u.months}` : '';
  return ys && ms ? `${ys} ${u.and} ${ms}` : ys || ms;
}
