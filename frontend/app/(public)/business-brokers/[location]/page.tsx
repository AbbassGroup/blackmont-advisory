import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/seo/json-ld';
import { Contact } from '@/components/landing/contact';
import { CredentialsBar } from '@/components/landing/credentials-bar';
import { FaqSection } from '@/components/landing/tabbed-page/faq-section';
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
  SITE_URL,
} from '@/lib/seo';
import {
  BROKER_LOCATIONS,
  SHARED_LOCATION_FAQS,
  brokerLocationBySlug,
} from '@/lib/data/broker-locations';
import { BrokersBanner } from '../_components/banner';
import { RelatedServices, cityServiceLinks } from '@/components/landing/location-page/related-services';
import { RecentDeals, StepsSection } from '@/components/landing/location-page/sections';
import { Testimonials } from '@/components/landing/testimonials';
import { SELL_STEPS, buyLocationBySlug, sellLocationBySlug } from '@/lib/data/location-pages';
import { RECENT_ACQUISITIONS } from '@/lib/data/recent-acquisitions';
import { buySuburbBySlug, sellSuburbBySlug } from '@/lib/data/suburb-pages';
import { ListingsStrip, findListings } from '@/components/landing/listings-strip';
import { aOrAn } from '@/lib/data/industry-states';
import {
  LocationAdvisory,
  LocationAreas,
  LocationIndustries,
  LocationMarket,
  LocationServices,
  OtherLocations,
} from '../_components/locations';

type LocationPageProps = {
  params: Promise<{ location: string }>;
};

// Only the cities in BROKER_LOCATIONS exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BROKER_LOCATIONS.map(({ slug }) => ({ location: slug }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const location = brokerLocationBySlug((await params).location);
  if (!location) return { title: 'Not Found' };
  return buildMetadata({
    path: `/business-brokers/${location.slug}`,
    title: location.title,
    description: location.description,
  });
}

export default async function BrokerLocationPage({ params }: LocationPageProps) {
  const location = brokerLocationBySlug((await params).location);
  if (!location) notFound();

  const path = `/business-brokers/${location.slug}`;
  const crumbs = [
    { name: 'Home', path: '' },
    { name: 'Business Brokers', path: '/business-brokers' },
    { name: location.city, path },
  ];
  const faqs = [...location.faqs, ...SHARED_LOCATION_FAQS];

  // Completed deals in this state (real data only).
  const deals = RECENT_ACQUISITIONS.filter((d) => d.state === location.stateAbbr);
  const dealsPlace = deals.every((d) => d.location === location.city) ? location.city : location.state;

  // Optional sections after the industries list: RecentDeals is always grey, so
  // the ones after it flip between grey and white from wherever it leaves off.
  const toneAt = (i: number) => ((deals.length ? 1 : 0) + i) % 2 === 1 ? 'white' : 'canvas';
  // Listings in this city or state (none for most regional pages: the block then disappears).
  const listings = await findListings({ places: [location.city, location.state] });
  const lead = listings.length ? 1 : 0;
  const listingsTone = toneAt(0);
  const offset = lead + (location.showReviews ? 1 : 0);
  const reviewsTone = location.showReviews ? toneAt(lead) : undefined;
  const areasTone = toneAt(offset);
  const faqTone = toneAt(offset + 1);

  // Regional broker pages only link to selling/buying pages that exist for the same place.
  const hasSell = !!(sellLocationBySlug(location.slug) ?? sellSuburbBySlug(location.slug));
  const hasBuy = !!(buyLocationBySlug(location.slug) ?? buySuburbBySlug(location.slug));
  const related = cityServiceLinks(location.slug, location.city, 'broker').filter(({ href }) =>
    href.startsWith('/selling-a-business/') ? hasSell : href.startsWith('/buying-a-business/') ? hasBuy : true,
  );

  const jsonLd = [
    breadcrumbJsonLd(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Business brokers ${location.city}`,
      serviceType: 'Business brokerage',
      description: location.description,
      url: absoluteUrl(path),
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: [
        { '@type': location.parent ? 'Place' : 'City', name: location.city },
        { '@type': 'State', name: location.state },
      ],
    },
    faqJsonLd(faqs),
  ];

  return (
    <div className='min-h-screen bg-white'>
      <JsonLd data={jsonLd} />
      <BrokersBanner
        crumbs={crumbs}
        eyebrow={`${location.state} business brokers`}
        title={location.h1}
        intro={location.intro}
        primary={{ href: '#contact', label: `Talk to ${aOrAn(location.city)} ${location.city} broker` }}
        secondary={{ href: '/business-valuation', label: 'Business valuation' }}
        image={location.image}
      />
      <CredentialsBar />
      <LocationServices location={location} />
      <LocationMarket location={location} />
      <LocationAdvisory location={location} />
      <StepsSection
        heading={`How we sell a business in ${location.city}`}
        intro='Five steps, one senior advisor, and nothing shared with a buyer until you approve them.'
        steps={SELL_STEPS}
      />
      <LocationIndustries location={location} />
      <RecentDeals
        heading={`Recent deals in ${dealsPlace}`}
        intro='Completed transactions we advised on. Business names are kept confidential.'
        deals={[...deals]}
      />
      <ListingsStrip
        listings={listings}
        tone={listingsTone}
        intro={`Businesses in ${location.city} and ${location.state} we have listed and sold. Business names stay confidential.`}
      />
      {reviewsTone && (
        <Testimonials
          tone={reviewsTone}
          heading={`What clients say about Blackmont`}
          intro='Reviews from buyers, sellers and the lawyers we work alongside.'
        />
      )}
      <LocationAreas location={location} tone={areasTone} />
      <FaqSection
        tone={faqTone}
        faqs={faqs}
        heading={`Business brokers ${location.city}: FAQs`}
        intro={`What ${location.city} owners and buyers ask us most.`}
      />
      <RelatedServices place={location.city} links={related} />
      <OtherLocations current={location.slug} />
      <Contact />
    </div>
  );
}
