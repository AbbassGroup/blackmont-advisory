import { LandingImage } from './landing-image';
import { LandingLink } from './landing-link';
import { cn } from '@/lib/utils';
import { toListingStatus } from '@/lib/listing-status';
import { listingPath, listingPlace, statusLabel, type PublicListing } from '@/lib/listings';

const IMAGE_SIZES = '(max-width: 680px) calc(100vw - 40px), (max-width: 1120px) calc(50vw - 40px), 420px';

const STATUS_CLASS: Record<string, string> = {
  'for-sale': 'border-midnight bg-midnight text-white',
  'under-offer': 'border-gilt bg-gilt text-midnight',
  'coming-soon': 'border-midnight bg-white text-midnight',
  sold: 'border-red-800 bg-red-800 text-white',
};

/** The status tag already says "Sold", so drop a leading "SOLD:" from the title. */
const cardTitle = (title: string) => title.replace(/^\s*sold\s*[:\-–|]\s*/i, '');

export function ListingCard({ listing }: { listing: PublicListing }) {
  const status = toListingStatus(listing.saleStatus);
  const headingId = `listing-${listing._id}`;
  const title = cardTitle(listing.title);
  const place = listingPlace(listing);

  return (
    <LandingLink
      href={listingPath(listing)}
      aria-labelledby={headingId}
      className='block h-full w-full min-w-0 no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gilt'
    >
      <article className='flex h-full w-full min-w-0 flex-col border border-advisory-rule bg-white'>
        <div className='group/image relative shrink-0 overflow-hidden bg-canvas'>
          {listing.image ? (
            <LandingImage
              src={listing.image}
              alt={`${title} – ${place}`}
              width={800}
              height={500}
              unoptimized
              loading='lazy'
              sizes={IMAGE_SIZES}
              className='block h-[210px] w-full object-cover'
            />
          ) : (
            <div aria-hidden='true' className='h-[210px] w-full bg-midnight' />
          )}
          <span
            className={cn(
              'absolute top-3 left-3 inline-flex items-center border px-2.5 py-1 text-[11px] leading-[1.6] font-semibold tracking-[0.08em] uppercase',
              STATUS_CLASS[status],
            )}
          >
            {statusLabel(listing)}
          </span>
        </div>
        <div className='flex flex-1 flex-col p-5'>
          <p className='m-0 mb-2 text-[13px] leading-[1.6] text-ink'>
            {[listing.category, place].filter(Boolean).join(' · ')}
          </p>
          <h3
            id={headingId}
            className='m-0 mb-4 font-advisory-heading text-lg leading-[1.35] font-bold tracking-normal text-midnight'
          >
            {title}
          </h3>
          {listing.price && (
            <dl className='m-0 mt-auto border-t border-advisory-rule pt-3'>
              <dt className='text-xs leading-[1.5] text-ink'>{status === 'sold' ? 'Listed at' : 'Asking price'}</dt>
              <dd className='m-0 font-advisory-heading text-xl leading-[1.4] font-bold text-midnight'>{listing.price}</dd>
            </dl>
          )}
        </div>
      </article>
    </LandingLink>
  );
}
