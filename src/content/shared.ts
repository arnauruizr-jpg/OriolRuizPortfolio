import type { BookId, CompetencyId, ExperienceMeta, ValueId } from './types';

/**
 * Dades confirmades per l'Oriol. Per afegir una experiència nova:
 * 1) afegir-la aquí, 2) afegir-ne el text a ca.ts i es.ts (mateix id).
 */
export const EXPERIENCES: ExperienceMeta[] = [
  {
    id: 'esplai', start: '2017-09', end: '2023-12', weight: 1,
    competencies: ['acompanyament', 'equip', 'responsabilitat', 'autonomia', 'adaptabilitat', 'convivencia', 'comunicacio', 'escolta'],
  },
  {
    id: 'menjador', start: '2021-11', end: '2023-06', weight: 1,
    competencies: ['acompanyament', 'convivencia', 'escolta', 'observacio', 'coordinacio', 'responsabilitat'],
  },
  {
    id: 'nexes', start: '2024-06', end: '2025-06', weight: 2,
    competencies: ['intervencio', 'observacio', 'equip', 'coordinacio', 'acompanyament', 'adaptabilitat'],
  },
  {
    id: 'masia', start: '2025-08', end: null, weight: 3,
    competencies: ['acompanyament', 'equip', 'convivencia', 'adaptabilitat', 'comunicacio', 'responsabilitat', 'autonomia', 'intervencio'],
  },
];

export const COMPETENCIES: CompetencyId[] = [
  'acompanyament', 'comunicacio', 'equip', 'observacio', 'convivencia', 'responsabilitat',
  'adaptabilitat', 'escolta', 'autonomia', 'intervencio', 'critic', 'coordinacio',
];

/** Competències que provenen de la formació (no d'una feina): l'Antropologia. */
export const FORMATION_COMPETENCIES: CompetencyId[] = ['critic', 'observacio'];

export const VALUES: ValueId[] = ['responsabilitat', 'serenitat', 'escolta', 'critic', 'adaptabilitat'];
export const BOOKS: BookId[] = ['batxillerat', 'antropologia', 'integracio'];

/**
 * Canals de contacte AUTORITZATS per l'Oriol. Mentre estigui buit, la web no mostra
 * cap enllaç de contacte (no s'inventen dades).
 * Exemple: { kind: 'email', label: 'oriol@example.cat', href: 'mailto:oriol@example.cat' }
 */
export const CONTACT_CHANNELS: { kind: 'email' | 'linkedin' | 'other'; label: string; href: string }[] = [];

/**
 * Currículum públic autoritzat (PDF dins public/cv/). Mentre sigui null no es mostra cap botó.
 * Exemple: 'cv/Oriol-Ruiz-CV.pdf'
 */
export const CV_FILE: string | null = null;

/** Retrat real de l'Oriol (public/assets/fotografies/). null = composició sense foto. */
export const PORTRAIT: string | null = null;

export const SITE_URL = 'https://arnauruizr-jpg.github.io/OriolRuizPortfolio/';

/**
 * Punts del jardí (aficions i interessos). Només es mostren els que hi hagi aquí,
 * amb text confirmat per l'Oriol. Coordenades sobre la il·lustració 1600×1000.
 * Exemple:
 * { id: 'lectures', x: 1260, y: 740, w: 90, h: 50, ca: { title: 'Lectures', text: '…' }, es: { title: 'Lecturas', text: '…' } }
 */
export interface GardenItem {
  id: string; x: number; y: number; w: number; h: number;
  ca: { title: string; text: string }; es: { title: string; text: string };
}
export const GARDEN_ITEMS: GardenItem[] = [];
