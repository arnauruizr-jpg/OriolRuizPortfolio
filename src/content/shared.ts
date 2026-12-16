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
  id: string; x: number; y: number; w: number; h: number; icon: string;
  /** Objecte pintat per a la targeta (public/assets/objectes/<art>.webp): el mateix que es veu al jardí. */
  art: string;
  /** 'cut' = objecte retallat (fons transparent) · 'scene' = fragment de la pintura del jardí */
  artKind: 'cut' | 'scene';
  ca: { title: string; text: string }; es: { title: string; text: string };
}
/** Aficions (indicades per l'Arnau; pendents que l'Oriol les revisi i les completi). Coordenades del marc 1600×1000. */
export const GARDEN_ITEMS: GardenItem[] = [
  {
    id: 'foulard', x: 745, y: 100, w: 128, h: 175, icon: '🧣', art: 'foulard', artKind: 'cut',
    ca: { title: 'El foulard de Fajmacor', text: "El foulard com a insígnia. L'espai que em va fer créixer i ser la persona que soc avui dia. L'oportunitat de compartir amb els altres." },
    es: { title: 'El pañuelo de Fajmacor', text: 'El pañuelo como insignia. El espacio que me hizo crecer y ser la persona que soy hoy. La oportunidad de compartir con los demás.' },
  },
  {
    id: 'maleta', x: 878, y: 668, w: 112, h: 107, icon: '🧳', art: 'maleta', artKind: 'cut',
    ca: { title: 'La maleta', text: "Sempre al meu costat. La que m'ha permès conèixer altres cultures i realitats. Un viatge que mai s'atura." },
    es: { title: 'La maleta', text: 'Siempre a mi lado. La que me ha permitido conocer otras culturas y realidades. Un viaje que nunca se detiene.' },
  },
  {
    id: 'futbol', x: 1312, y: 692, w: 86, h: 86, icon: '⚽', art: 'futbol', artKind: 'cut',
    ca: { title: 'El futbol', text: "La pilota sempre a prop. El futbol m'ensenya el mateix que la feina: ningú guanya sol, i l'equip es construeix cada dia." },
    es: { title: 'El fútbol', text: 'La pelota siempre cerca. El fútbol me enseña lo mismo que el trabajo: nadie gana solo, y el equipo se construye cada día.' },
  },
  {
    id: 'muntanya', x: 1330, y: 280, w: 260, h: 140, icon: '⛰️', art: 'muntanya', artKind: 'scene',
    ca: { title: 'La muntanya', text: 'Caminar, pujar i mirar lluny. A la muntanya desconnecto i recupero la calma per tornar amb energia.' },
    es: { title: 'La montaña', text: 'Caminar, subir y mirar lejos. En la montaña desconecto y recupero la calma para volver con energía.' },
  },
  {
    id: 'familia', x: 160, y: 612, w: 390, h: 170, icon: '🫶', art: 'familia', artKind: 'scene',
    ca: { title: 'La família', text: "El banc on tot comença. Passar temps amb la família és el que em fa tocar de peus a terra i d'on surten els meus valors." },
    es: { title: 'La familia', text: 'El banco donde todo empieza. Pasar tiempo con la familia es lo que me mantiene con los pies en el suelo y de donde salen mis valores.' },
  },
  {
    id: 'cuina', x: 1395, y: 555, w: 205, h: 180, icon: '🍲', art: 'cuina', artKind: 'scene',
    ca: { title: 'La cuina', text: 'Cuinar amb temps i per als altres. Una taula parada és una de les millors maneres de compartir.' },
    es: { title: 'La cocina', text: 'Cocinar con calma y para los demás. Una mesa puesta es una de las mejores maneras de compartir.' },
  },
];
