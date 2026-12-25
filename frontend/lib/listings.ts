import { listingStatusLabel, toListingStatus } from '@/lib/listing-status';

/** Public listing fields used by the /listings index and the listing strips. */
export type PublicListing = {
  _id: string;
  slug?: string;
  title: string;
  category?: string;
  businessType?: string;
  location?: string;
  suburb?: string;
  price?: string;
  image?: string;
  summary?: string;
  saleStatus?: string;
  createdAt?: string;
};

/**
 * Listings are hidden from the public site. Set to true to bring back the
 * listing strips on the industry, location and broker pages. The /listings
 * index, footer, sitemap and llms.txt entries are commented out separately.
 */
export const SHOW_PUBLIC_LISTINGS: boolean = false;

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5005';

/**
 * Every public listing, newest first. Cached for an hour like the sitemap, and
 * never throws: a listings outage must not take down the pages that show them.
 */
export async function fetchPublicListings(): Promise<PublicListing[]> {
  try {
    const res = await fetch(`${API_BASE}/api/listings`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data: unknown = await res.json();
    return Array.isArray(data) ? (data as PublicListing[]) : [];
  } catch {
    return [];
  }
}

export const listingPath = (l: Pick<PublicListing, '_id' | 'slug'>) => `/listings/${l.slug || l._id}`;

export const isSold = (l: PublicListing) => toListingStatus(l.saleStatus) === 'sold';

export const statusLabel = (l: PublicListing) => listingStatusLabel(l.saleStatus);

/** "Melbourne", "Western Sydney, Sydney": suburb first when it adds detail. */
export function listingPlace(l: PublicListing): string {
  const parts = [l.suburb, l.location].filter((p): p is string => Boolean(p && p.trim()));
  const unique = parts.filter((p, i) => parts.findIndex((q) => q.toLowerCase() === p.toLowerCase()) === i);
  return unique.join(', ') || 'Australia';
}

export type ListingMatch = {
  /** Matched against location + suburb, case-insensitive substring. */
  places?: string[];
  /** Matched against category + businessType + title, case-insensitive substring. */
  terms?: string[];
};

/**
 * Industry guide slug → words to look for in a listing's category, business
 * type or title. Industries without listings are left out, so their pages
 * show no listing block.
 */
export const INDUSTRY_LISTING_TERMS: Record<string, string[]> = {
  'ndis-provider': ['ndis'],
  'healthcare-business': ['ndis', 'healthcare', 'medical', 'dental', 'allied health'],
  'manufacturing-business': ['manufactur'],
  'cafe-or-restaurant': ['restaurant', 'cafe'],
  'cleaning-business': ['cleaning', 'fleet wash', 'washing'],
  'trades-business': ['building', 'construction', 'concret', 'trade'],
  'gym-or-fitness-business': ['fitness', 'gym'],
  'ecommerce-business': ['ecommerce', 'e-commerce'],
  'professional-services-firm': ['consult'],
};

/** Listings matching any place OR any term. Sold ones last, newest first within each group. */
export function matchListings(all: PublicListing[], match: ListingMatch): PublicListing[] {
  const places = (match.places ?? []).map((p) => p.toLowerCase());
  const terms = (match.terms ?? []).map((t) => t.toLowerCase());
  const hits = all.filter((l) => {
    const where = `${l.location ?? ''} ${l.suburb ?? ''}`.toLowerCase();
    const what = `${l.category ?? ''} ${l.businessType ?? ''} ${l.title}`.toLowerCase();
    return places.some((p) => where.includes(p)) || terms.some((t) => what.includes(t));
  });
  return [...hits.filter((l) => !isSold(l)), ...hits.filter(isSold)];
}
