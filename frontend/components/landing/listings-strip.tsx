import type { ReactNode } from 'react';
import { SectionShell } from '@/components/landing/tabbed-page/section-shell';
import { LandingTextLink } from '@/components/landing/presentation';
import { ListingCard } from './listing-card';
import { SHOW_PUBLIC_LISTINGS, fetchPublicListings, isSold, matchListings, type ListingMatch, type PublicListing } from '@/lib/listings';

/**
 * Listings for a page's industry or location, capped at `limit`. Pages call
 * this first so they know whether the strip renders (it affects the grey/white
 * alternation of the sections around it).
 */
export async function findListings(match: ListingMatch, limit = 3): Promise<PublicListing[]> {
  if (!SHOW_PUBLIC_LISTINGS) return [];
  return matchListings(await fetchPublicListings(), match).slice(0, limit);
}

/**
 * Current and recently sold listings that match a page's industry or location.
 * Renders nothing without listings, so pages never show an empty block. Gives
 * the listing pages crawlable links from pages Google already ranks.
 */
export function ListingsStrip({
  listings,
  id = 'listings',
  heading,
  intro,
  tone = 'white',
}: {
  listings: PublicListing[];
  id?: string;
  heading?: ReactNode;
  intro?: ReactNode;
  tone?: 'white' | 'canvas';
}) {
  if (listings.length === 0) return null;

  const allSold = listings.every(isSold);
  return (
    <SectionShell
      id={id}
      tone={tone}
      heading={heading ?? (allSold ? 'Recently sold by Blackmont' : 'Businesses for sale and recently sold')}
      intro={intro}
    >
      <ul role='list' className='m-0 grid list-none grid-cols-1 gap-6 p-0 min-[681px]:grid-cols-2 min-[1121px]:grid-cols-3'>
        {listings.map((l) => (
          <li key={l._id} className='min-w-0'>
            <ListingCard listing={l} />
          </li>
        ))}
      </ul>
      <p className='m-0 mt-8'>
        <LandingTextLink href='/listings'>See all businesses for sale and recently sold</LandingTextLink>
      </p>
    </SectionShell>
  );
}
