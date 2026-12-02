export type Lang = 'ca' | 'es';
export const LANGS: Lang[] = ['ca', 'es'];
/** Idioma predeterminat. Canviar aquí per fer servir el castellà per defecte. */
export const DEFAULT_LANG: Lang = 'ca';

export type ExperienceId = 'esplai' | 'menjador' | 'nexes' | 'masia';
export type CompetencyId =
  | 'acompanyament' | 'comunicacio' | 'equip' | 'observacio' | 'convivencia' | 'responsabilitat'
  | 'adaptabilitat' | 'escolta' | 'autonomia' | 'intervencio' | 'critic' | 'coordinacio';
export type ValueId = 'responsabilitat' | 'serenitat' | 'escolta' | 'critic' | 'adaptabilitat';
export type BookId = 'batxillerat' | 'antropologia' | 'integracio';

export type RouteId =
  | { room: 'exterior' } | { room: 'casa' } | { room: 'habitacio' } | { room: 'despatx' }
  | { room: 'expedient'; id: ExperienceId } | { room: 'jardi' } | { room: 'perfil' } | { room: 'contacte' };

export type RoomKey = RouteId['room'];

/** Dades estructurals (no depenen de l'idioma). */
export interface ExperienceMeta {
  id: ExperienceId;
  start: string; // AAAA-MM
  end: string | null; // null = actualitat
  /** Pes visual a la línia temporal i al despatx (1 = menor, 3 = protagonista). */
  weight: 1 | 2 | 3;
  competencies: CompetencyId[];
}

export interface ExperienceText {
  slug: string;
  narrativeTitle: string;
  role: string;
  organization: string;
  place: string;
  programme?: string;
  /** Lloc de treball concret, si és diferent de l'organització. */
  workplace?: string;
  /** Àmbit i amb qui es treballava (derivat dels textos confirmats). */
  field: string;
  people: string;
  stage: string; // etapa narrativa (2017: Els primers passos...)
  context: string[];
  learnings: string[];
  learningsTitle: string;
  significance: string;
  quote?: string;
}

export interface SiteContent {
  meta: { title: string; description: string; ogAlt: string };
  ui: Record<string, string>;
  slugs: Record<Exclude<RoomKey, 'expedient' | 'exterior'>, string>;
  exterior: { discipline: string; tagline: string; enter: string; skip: string; knock: string };
  rooms: Record<'habitacio' | 'despatx' | 'jardi', { name: string; subtitle: string; teaser: string }>;
  about: { intro: string[]; roots: string[]; closing: string; toOffice: string };
  books: Record<BookId, { spine: string; title: string; body: string[] }>;
  values: Record<ValueId, { name: string; text: string }>;
  experiences: Record<ExperienceId, ExperienceText>;
  competencies: Record<CompetencyId, string>;
  stages: { year: string; label: string }[];
  garden: { intro: string[] };
  profile: { headline: string; summary: string[] };
  contact: { text: string };
}
