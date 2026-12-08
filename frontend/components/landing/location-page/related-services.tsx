import { ArrowUpRight } from 'lucide-react';
import { LandingContainer, LandingTextLink } from '@/components/landing/presentation';

export type RelatedService = {
  href: string;
  /** Link text: the phrase the target page is built around, e.g. "Businesses for sale in Toorak". */
  label: string;
  detail: string;
};

/**
 * Cross-links between the selling, buying and broker pages for one place.
 * Each page type targets a different search (sell / for sale / broker), and
 * these links tell Google which page answers which, instead of the pages
 * competing for the same query.
 */
export function RelatedServices({ place, links }: { place: string; links: RelatedService[] }) {
  if (!links.length) return null;
  return (
    <nav aria-label={`Other Blackmont services in ${place}`} className='bg-white py-10 min-[681px]:py-12'>
      <LandingContainer>
        <p className='m-0 mb-4 text-[15px] font-semibold text-midnight'>Also in {place}</p>
        <ul role='list' className='m-0 grid list-none gap-6 p-0 min-[931px]:grid-cols-3 min-[931px]:gap-10'>
          {links.map(({ href, label, detail }) => (
            <li key={href} className='border-t border-advisory-rule pt-4'>
              <LandingTextLink
                href={href}
                className='inline-flex min-h-11 items-start gap-3 font-advisory-heading text-[20px] leading-[1.45] no-underline'
              >
                {label}
                <ArrowUpRight aria-hidden='true' className='mt-1.5 size-4 shrink-0 text-gilt' />
              </LandingTextLink>
              <p className='mt-1 mb-0 text-[15px] leading-[1.7]'>{detail}</p>
            </li>
          ))}
        </ul>
      </LandingContainer>
    </nav>
  );
}

/** The three page types for a city, minus the one being viewed. */
export function cityServiceLinks(
  citySlug: string,
  city: string,
  current: 'sell' | 'buy' | 'broker',
): RelatedService[] {
  const all: Record<'sell' | 'buy' | 'broker', RelatedService> = {
    sell: {
      href: `/selling-a-business/${citySlug}`,
      label: `Sell my business in ${city}`,
      detail: `A confidential, senior-led sale for ${city} business owners.`,
    },
    buy: {
      href: `/buying-a-business/${citySlug}`,
      label: `Businesses for sale in ${city}`,
      detail: `Listed and off-market businesses, with an advisor acting for you as the buyer.`,
    },
    broker: {
      href: `/business-brokers/${citySlug}`,
      label: `Business brokers in ${city}`,
      detail: `Who we are, how we work and what we charge in ${city}.`,
    },
  };
  return (['broker', 'sell', 'buy'] as const).filter((k) => k !== current).map((k) => all[k]);
}
