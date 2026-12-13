import type { DevotionalDocument } from '../../types/devotional';
import { ganpatiAtharvashirsha } from './ganpati-atharvashirsha';
import { gayatriMantra } from './gayatri-mantra';
import { mahamrityunjayaMantra } from './mahamrityunjaya-mantra';
import { sriSuktamPdf } from './sri-suktam-pdf';
import { sankatnashanGaneshStotra } from './sankatnashan-ganesh-stotra';
import { mahalakshmiAshtakam } from './mahalakshmi-ashtakam';
import { sankatMochanHanumanAshtak } from './sankat-mochan-hanuman-ashtak';

export const PRAYERS: DevotionalDocument[] = [
  sriSuktamPdf,
  ganpatiAtharvashirsha,
  gayatriMantra,
  mahamrityunjayaMantra,
  sankatnashanGaneshStotra,
  mahalakshmiAshtakam,
  sankatMochanHanumanAshtak,
];

export function getPrayerBySlug(slug: string): DevotionalDocument | undefined {
  return PRAYERS.find((p) => p.slug === slug);
}

export function getPrayersByDeity(deitySlug: string): DevotionalDocument[] {
  return PRAYERS.filter((p) => p.deitySlugs.includes(deitySlug));
}
