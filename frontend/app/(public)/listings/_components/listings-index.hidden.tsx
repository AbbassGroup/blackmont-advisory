// HIDDEN: this was app/(public)/listings/page.tsx. To restore it, move it back to that path
// and remove the /listings redirect in next.config.ts.
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/json-ld';
import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import {
  LandingButtonLink,
  LandingContainer,
  LandingTextLink,
} from '@/components/landing/presentation';
import { SectionShell, bodyText, cardTitle } from '@/components/landing/tabbed-page/section-shell';
import { FaqSection, type Faq } from '@/components/landing/tabbed-page/faq-section';
import { ClosingCta } from '@/components/landing/tabbed-page/closing-cta';
import { ListingCard } from '@/components/landing/listing-card';
import { PINNED_ACQUISITION_LISTING, PINNED_ACQUISITION_LISTING_ID } from '@/data/pinned-listing';
import { fetchPublicListings, isSold, listingPath, type PublicListing } from '@/lib/listings';
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, itemListJsonLd } from '@/lib/seo';

/**
 * Index of every public listing: current opportunities first, then recently
 * sold. Gives the listing pages a crawlable hub (they were sitemap-only) and
 * targets "businesses for sale" / "business for sale Melbourne".
 */

const PATH = '/listings';
const TITLE = 'Businesses for Sale in Australia';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: 'Businesses for Sale in Melbourne & Australia | Blackmont',
  description:
    'Browse businesses for sale in Melbourne, Sydney, Brisbane and across Australia, plus businesses recently sold by Blackmont Advisory. Enquire under NDA.',
});

const CRUMBS = [
  { name: 'Home', path: '' },
  { name: 'Businesses for sale', path: PATH },
];

const PINNED: PublicListing = {
  _id: PINNED_ACQUISITION_LISTING_ID,
  slug: PINNED_ACQUISITION_LISTING_ID,
  title: PINNED_ACQUISITION_LISTING.title,
  category: 'Acquisition opportunities',
  location: PINNED_ACQUISITION_LISTING.location,
  price: PINNED_ACQUISITION_LISTING.price,
  image: PINNED_ACQUISITION_LISTING.image,
  saleStatus: 'for-sale',
};

const STEPS = [
  {
    title: 'Enquire on a listing',
    text: 'Open the listing and register your interest. Listings are marketed without the business name to protect the owner, staff and customers.',
  },
  {
    title: 'Sign the confidentiality agreement',
    text: 'Every buyer signs an NDA online before seeing any detail. It takes a couple of minutes and is reviewed by the broker handling the sale.',
  },
  {
    title: 'Receive the information memorandum',
    text: 'Once approved, you receive the information memorandum with the business name, financials and operations, and can arrange a meeting with the broker.',
  },
];

const FAQS: Faq[] = [
  {
    q: 'How do I enquire about a business for sale?',
    a: 'Open the listing, register your interest and sign the confidentiality agreement online. Once the broker approves it, you receive the information memorandum with the business name, financials and operating detail.',
  },
  {
    q: 'Why are the business names hidden?',
    a: 'Owners sell confidentially so staff, customers, suppliers and competitors do not find out before a deal is done. The name and full details are released to qualified buyers after they sign an NDA.',
  },
  {
    q: 'Do you have businesses for sale that are not listed here?',
    a: 'Yes. Some owners only want to be introduced to buyers privately, so many businesses are sold off market. Tell us what you want to buy and we will let you know about suitable opportunities, listed or not.',
    link: { href: '/buying-a-business', label: 'Buying a business with Blackmont' },
  },
  {
    q: 'Why do you show businesses that have already sold?',
    a: 'Recently sold listings show the kinds of businesses we sell, their size and where they are. If you own a similar business, they are a useful guide to buyer interest in your industry.',
    link: { href: '/business-valuation', label: 'Estimate what your business is worth' },
  },
  {
    q: 'I want to sell my business. Can it be listed here?',
    a: 'Yes. We value the business, prepare the information memorandum and market it confidentially here and to our buyer database. Start with a confidential conversation.',
    link: { href: '/selling-a-business', label: 'Selling a business with Blackmont' },
  },
];

function ListingGrid({ listings }: { listings: PublicListing[] }) {
  return (
    <ul role='list' className='m-0 grid list-none grid-cols-1 gap-6 p-0 min-[681px]:grid-cols-2 min-[1121px]:grid-cols-3'>
      {listings.map((l) => (
        <li key={l._id} className='min-w-0'>
          <ListingCard listing={l} />
        </li>
      ))}
    </ul>
  );
}

export default async function ListingsPage() {
  const all = await fetchPublicListings();
  const current = [PINNED, ...all.filter((l) => !isSold(l))];
  const sold = all.filter(isSold);

  const jsonLd = [
    breadcrumbJsonLd(CRUMBS),
    itemListJsonLd(
      TITLE,
      [...current, ...sold].map((l) => ({ name: l.title, description: l.summary ?? l.title, path: listingPath(l) })),
    ),
    faqJsonLd(FAQS),
  ];

  return (
    <div className='min-h-screen bg-white'>
      <JsonLd data={jsonLd} />

      <section aria-labelledby='listings-title' className='border-b border-advisory-rule bg-canvas py-12 min-[681px]:py-14 min-[1121px]:py-16'>
        <LandingContainer>
          <Breadcrumbs items={CRUMBS} tone='light' />
          <h1
            id='listings-title'
            className='m-0 mt-8 mb-6 max-w-[760px] font-advisory-heading text-[clamp(34px,8vw,48px)] leading-[1.2] font-bold tracking-normal text-midnight min-[931px]:text-[clamp(38px,3.8vw,54px)]'
          >
            {TITLE}
          </h1>
          <p className='m-0 mb-5 max-w-[680px] text-base leading-[1.8] text-ink min-[681px]:text-[17px]'>
            Established businesses for sale in Melbourne, Sydney, Brisbane and across Australia, from trade and
            building services to healthcare, eCommerce and hospitality. Every listing is sold confidentially: sign an
            NDA to see the business name and full financials.
          </p>
          <nav aria-label='Listing page actions' className='mt-7 flex flex-wrap items-center gap-x-6 gap-y-4'>
            <LandingButtonLink href='#for-sale'>View businesses for sale</LandingButtonLink>
            {sold.length > 0 && (
              <LandingTextLink href='#recently-sold' className='inline-flex min-h-11 items-center'>
                Recently sold
              </LandingTextLink>
            )}
          </nav>
        </LandingContainer>
      </section>

      <SectionShell
        id='for-sale'
        heading='Businesses for sale'
        intro='Current opportunities, including businesses under offer and coming soon. Open a listing to enquire.'
      >
        <ListingGrid listings={current} />
      </SectionShell>

      {sold.length > 0 && (
        <SectionShell
          id='recently-sold'
          tone='canvas'
          heading='Recently sold by Blackmont'
          intro='A selection of businesses we have sold. Own something similar? These show the buyer demand in your industry.'
        >
          <ListingGrid listings={sold} />
          <p className='m-0 mt-8'>
            <LandingTextLink href='/business-valuation'>Find out what your business could sell for</LandingTextLink>
          </p>
        </SectionShell>
      )}

      <SectionShell
        id='how-to-enquire'
        heading='How to enquire about a business for sale'
        intro='Listings are confidential. Here is how you get from a listing to the full information.'
      >
        <ol className='m-0 grid list-none gap-4 p-0 min-[681px]:grid-cols-3 min-[681px]:gap-6'>
          {STEPS.map((s, i) => (
            <li key={s.title} className='border-t-2 border-gilt bg-canvas p-6 min-[681px]:p-7'>
              <p className='m-0 mb-2 text-sm font-semibold text-midnight'>Step {i + 1}</p>
              <h3 className={cardTitle}>{s.title}</h3>
              <p className={bodyText}>{s.text}</p>
            </li>
          ))}
        </ol>
      </SectionShell>

      <FaqSection
        faqs={FAQS}
        heading='Businesses for sale: FAQs'
        intro='What buyers and owners ask us about our listings.'
      />

      <ClosingCta
        heading='Not seeing the right business?'
        text='Many businesses sell off market. Tell us what you want to buy and we will be in touch when one fits.'
        enquireHref='/buying-a-business#enquire'
      />
    </div>
  );
}
