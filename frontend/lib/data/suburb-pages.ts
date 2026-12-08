import { brokerLocationBySlug, type BrokerLocation } from '@/lib/data/broker-locations';
import { sellLocationBySlug, type LocationPage } from '@/lib/data/location-pages';
import { BRISBANE } from '@/lib/data/suburbs/brisbane';
import { BRISBANE_B } from '@/lib/data/suburbs/brisbane-b';
import { MELBOURNE_A } from '@/lib/data/suburbs/melbourne-a';
import { MELBOURNE_B } from '@/lib/data/suburbs/melbourne-b';
import { MELBOURNE_C } from '@/lib/data/suburbs/melbourne-c';
import { MELBOURNE_D } from '@/lib/data/suburbs/melbourne-d';
import { MELBOURNE_E } from '@/lib/data/suburbs/melbourne-e';
import { MELBOURNE_F } from '@/lib/data/suburbs/melbourne-f';
import { PERTH } from '@/lib/data/suburbs/perth';
import { PERTH_B } from '@/lib/data/suburbs/perth-b';
import { SYDNEY } from '@/lib/data/suburbs/sydney';
import { SYDNEY_B } from '@/lib/data/suburbs/sydney-b';
import { SYDNEY_C } from '@/lib/data/suburbs/sydney-c';
import { SUBURB_LOCAL, type SuburbLocal } from '@/lib/data/suburbs/local';
import type { SuburbEntry } from '@/lib/data/suburbs/types';

/**
 * CBD and inner-city pages under /selling-a-business/<suburb> and
 * /buying-a-business/<suburb>. They share the city pages' URL level, so a
 * suburb slug must never equal a city slug (checked below).
 *
 * A SuburbPage is a LocationPage whose `place` is the parent city, so the
 * city-page sections (overview, tips, FAQs) render it unchanged.
 */

export type SuburbPage = LocationPage & {
  suburb: { slug: string; name: string; nearby: string[] };
  keyword: string;
  imageAlt: string;
  keywords?: string[];
  /** Local market section, on the suburbs that have one (see suburbs/local.ts). */
  local?: SuburbLocal;
};

export const SUBURBS: SuburbEntry[] = [...MELBOURNE_A, ...MELBOURNE_B, ...MELBOURNE_C, ...MELBOURNE_D, ...MELBOURNE_E, ...MELBOURNE_F, ...SYDNEY, ...SYDNEY_B, ...SYDNEY_C, ...BRISBANE, ...BRISBANE_B, ...PERTH, ...PERTH_B];

function cityOf(entry: SuburbEntry): BrokerLocation {
  const city = brokerLocationBySlug(entry.city);
  if (!city) throw new Error(`Suburb "${entry.slug}" has unknown city "${entry.city}"`);
  // Suburb and city pages share /selling-a-business/<slug>. (A suburb may share a
  // slug with a regional broker page, e.g. central-coast: that is a different route.)
  if (sellLocationBySlug(entry.slug)) throw new Error(`Suburb slug "${entry.slug}" clashes with a city`);
  return city;
}

function toPages(mode: 'sell' | 'buy'): SuburbPage[] {
  return SUBURBS.map((entry) => {
    const { keyword, imageAlt, ...copy } = entry[mode];
    const local = SUBURB_LOCAL[entry.slug];
    const localFaqs = local ? (mode === 'sell' ? local.sellFaqs : local.buyFaqs) : [];
    return {
      ...copy,
      faqs: [...copy.faqs, ...localFaqs],
      local,
      slug: entry.slug,
      place: cityOf(entry),
      suburb: { slug: entry.slug, name: entry.name, nearby: entry.nearby },
      keyword,
      imageAlt,
    };
  });
}

for (const slug of Object.keys(SUBURB_LOCAL)) {
  if (!SUBURBS.some((s) => s.slug === slug)) throw new Error(`Local content for unknown suburb "${slug}"`);
}

export const SELL_SUBURBS = toPages('sell');
export const BUY_SUBURBS = toPages('buy');

export const sellSuburbBySlug = (slug: string) => SELL_SUBURBS.find((s) => s.slug === slug);
export const buySuburbBySlug = (slug: string) => BUY_SUBURBS.find((s) => s.slug === slug);

/** Suburb pages in one city, keyed by display name (matches areaGroups). */
export function suburbHrefsFor(citySlug: string, basePath: string): Record<string, string> {
  return Object.fromEntries(
    SUBURBS.filter((s) => s.city === citySlug).map((s) => [s.name, `${basePath}/${s.slug}`]),
  );
}
