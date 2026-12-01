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
