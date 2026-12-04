import type { DevotionalDocument } from '../../types/devotional';
import { ganpatiAtharvashirsha } from './ganpati-atharvashirsha';
import { gayatriMantra } from './gayatri-mantra';
import { mahamrityunjayaMantra } from './mahamrityunjaya-mantra';
import { shriSuktam } from './shri-suktam';
import { sankatnashanGaneshStotra } from './sankatnashan-ganesh-stotra';

export const PRAYERS: DevotionalDocument[] = [
  ganpatiAtharvashirsha,
  gayatriMantra,
  mahamrityunjayaMantra,
  shriSuktam,
  sankatnashanGaneshStotra,
];

export function getPrayerBySlug(slug: string): DevotionalDocument | undefined {
  return PRAYERS.find((p) => p.slug === slug);
}

export function getPrayerByPdfSlug(pdfSlug: string): DevotionalDocument | undefined {
  return PRAYERS.find((p) => p.pdfSlug === pdfSlug);
}

export function getPrayersByDeity(deitySlug: string): DevotionalDocument[] {
  return PRAYERS.filter((p) => p.deitySlugs.includes(deitySlug));
}

export function getPrayersByFestival(festivalSlug: string): DevotionalDocument[] {
  return PRAYERS.filter((p) => p.festivalSlugs.includes(festivalSlug));
}
