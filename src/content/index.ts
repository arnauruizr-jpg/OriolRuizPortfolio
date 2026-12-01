import ca from './ca';
import es from './es';
import type { Lang, SiteContent } from './types';
import { CONTACT_CHANNELS } from './shared';

export const CONTENT: Record<Lang, SiteContent> = { ca, es };
export const HAS_CONTACT = CONTACT_CHANNELS.length > 0;
export * from './types';
export * from './shared';
