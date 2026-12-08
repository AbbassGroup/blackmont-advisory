import { ArrowRight, Check, ClipboardCheck, Compass, MapPin, Phone, Scale, Search, Store } from 'lucide-react';
import { LandingLink } from '@/components/landing/landing-link';
import { LandingTextLink } from '@/components/landing/presentation';
import {
  SectionShell,
  bodyText,
  cardTitle,
} from '@/components/landing/tabbed-page/section-shell';
import { StateOutline } from '@/components/landing/tabbed-page/state-outlines';
import {
  BROKER_CITIES,
  BROKER_LOCATIONS,
  brokerRegionsOf,
  type BrokerLocation,
} from '@/lib/data/broker-locations';
import { industryBySlug } from '@/lib/data/industry-benchmarks';
import { INDUSTRY_STATES, aOrAn, industryLabel, industryStateCopy, lowerLabel } from '@/lib/data/industry-states';
import { SUBURBS } from '@/lib/data/suburb-pages';

const locationPath = (slug: string) => `/business-brokers/${slug}`;

function LocationCard({ location }: { location: BrokerLocation }) {
  return (
    <LandingLink
      href={locationPath(location.slug)}
      className='lp-card group min-h-[220px] min-[681px]:p-7'
    >
      <span aria-hidden='true' className='lp-card-bar' />
      <StateOutline
        name={location.outline}
        className='lp-outline -right-6 h-[78%]'
      />
      <span className='mb-3 text-xs font-bold tracking-[0.14em] text-gilt uppercase'>
        {location.state} · {location.stateAbbr}
      </span>
      <span className='mb-2 font-advisory-heading text-2xl leading-[1.3] font-bold text-midnight'>
        {location.city}
      </span>
      <span className='mb-6 max-w-[240px] text-[15px] leading-[1.65] text-ink'>{location.summary}</span>
      <span className='mt-auto inline-flex items-center gap-2 text-sm font-bold text-midnight'>
        Business brokers {location.city}
        <ArrowRight size={16} aria-hidden='true' className='lp-nudge' />
      </span>
    </LandingLink>
  );
}

/* ── Hub: find a broker near you ─────────────────────────────── */

export function LocationsGrid() {
  return (
    <SectionShell
      id='locations'
      tone='canvas'
      heading='Find a business broker near you'
      intro='Based in Melbourne, acting for sellers and buyers in every state and territory, from the capital cities to the regional centres.'
    >
      <ul className='m-0 grid list-none gap-4 p-0 min-[681px]:grid-cols-2 min-[681px]:gap-5 min-[1121px]:grid-cols-4 min-[1121px]:gap-6'>
        {BROKER_CITIES.map((location) => (
          <li key={location.slug}>
            <LocationCard location={location} />
          </li>
        ))}
      </ul>
      <h3 className='m-0 mt-12 mb-5 font-advisory-heading text-xl leading-[1.35] font-bold text-midnight'>
        Regional business brokers
      </h3>
      <div className='grid gap-x-10 gap-y-6 min-[681px]:grid-cols-3'>
        {BROKER_CITIES.filter(({ slug }) => brokerRegionsOf(slug).length).map((city) => (
          <div key={city.slug}>
            <p className='m-0 mb-2 text-xs font-bold tracking-[0.14em] text-gilt uppercase'>
              {city.state}
            </p>
            <ul className='m-0 list-none space-y-1 p-0'>
              {brokerRegionsOf(city.slug).map((region) => (
                <li key={region.slug}>
                  <LandingTextLink href={locationPath(region.slug)} className='inline-flex min-h-10 items-center text-[15px]'>
                    Business brokers {region.city}
                  </LandingTextLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

/* ── Location: selling or buying ─────────────────────────────── */

export function LocationServices({ location }: { location: BrokerLocation }) {
  const services = [
    {
      href: '/selling-a-business',
      icon: Store,
      title: `Selling a business in ${location.city}`,
      text: `We value your business, prepare it for market and take it to qualified buyers privately, then negotiate through to settlement. Nothing about your ${location.city} business is shared without your approval.`,
      cta: 'How we sell a business',
    },
    {
      href: '/buying-a-business',
      icon: Search,
      title: `Buying a business in ${location.city}`,
      text: `We find, value and negotiate the right business for you in ${location.city} and across ${location.stateAbbr}, on and off market, working only on your side of the deal.`,
      cta: 'How we help buyers',
    },
  ];

  return (
    <SectionShell
      id='services'
      heading={`Business broker services in ${location.city}`}
      intro='We act for sellers and buyers, never for both sides of the same deal.'
    >
      <ul className='m-0 grid list-none gap-5 p-0 min-[931px]:grid-cols-2 min-[931px]:gap-6'>
        {services.map(({ href, icon: Icon, title, text, cta }) => (
          <li key={href}>
            <LandingLink
              href={href}
              className='group relative flex h-full flex-col overflow-hidden border border-advisory-rule bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-gilt hover:shadow-[0_22px_48px_-28px_rgba(15,22,35,0.55)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gilt motion-reduce:transition-none motion-reduce:hover:translate-y-0 min-[681px]:p-8'
            >
              <span aria-hidden='true' className='lp-card-bar' />
              <span className='mb-5 flex size-12 items-center justify-center bg-midnight text-gilt transition-colors duration-300 group-hover:bg-gilt group-hover:text-midnight motion-reduce:transition-none'>
                <Icon size={22} strokeWidth={1.75} aria-hidden='true' />
              </span>
              <h3 className={cardTitle}>{title}</h3>
              <p className={`${bodyText} mb-6`}>{text}</p>
              <span className='mt-auto inline-flex items-center gap-2 text-sm font-bold text-midnight'>
                {cta}
                <ArrowRight size={16} aria-hidden='true' className='lp-nudge' />
              </span>
            </LandingLink>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

/* ── Location: local market + highlights ─────────────────────── */

export function LocationMarket({ location }: { location: BrokerLocation }) {
  return (
    <SectionShell id='market' tone='canvas' heading={location.marketHeading}>
      <div className='grid items-stretch gap-6 min-[931px]:grid-cols-[1.1fr_0.9fr] min-[931px]:gap-10'>
        <div className='space-y-5 self-center'>
          {location.market.map((para) => (
            <p key={para} className='m-0 text-[15px] leading-[1.8] text-ink min-[681px]:text-base'>
              {para}
            </p>
          ))}
        </div>
        <div className='relative isolate overflow-hidden border-t-[3px] border-gilt bg-midnight p-6 text-white min-[681px]:p-8'>
          <StateOutline
            name={location.outline}
            className='pointer-events-none absolute -right-8 -bottom-8 -z-10 h-[75%] w-auto fill-gilt/[0.12]'
          />
          <p className='m-0 mb-5 text-xs font-bold tracking-[0.14em] text-gilt uppercase'>
            Why Blackmont in {location.city}
          </p>
          <ul className='m-0 list-none space-y-4 p-0'>
            {location.highlights.map((point) => (
              <li key={point} className='flex items-start gap-3 text-[15px] leading-[1.6] text-white/90'>
                <Check size={18} strokeWidth={2.25} aria-hidden='true' className='mt-[3px] shrink-0 text-gilt' />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}

/* ── Location: areas covered ─────────────────────────────────── */

/** Suburb or region name → its selling page, for linking the area chips. */
const SELL_PAGE_BY_NAME = new Map(SUBURBS.map((s) => [s.name, `/selling-a-business/${s.slug}`]));

const chipClass = 'border border-advisory-rule bg-canvas px-3 py-1.5 text-sm text-ink';

export function LocationAreas({ location, tone }: { location: BrokerLocation; tone?: 'white' | 'canvas' }) {
  const { office } = location;
  return (
    <SectionShell
      id='areas'
      tone={tone}
      heading={`Areas we cover in ${location.city} and ${location.stateAbbr}`}
      intro={`Wherever your business is in ${location.state}, we can help you sell it or find the right one to buy.`}
    >
      {office && (
        <div className='mb-10 flex flex-col gap-4 border-l-[3px] border-gilt bg-midnight p-6 text-white min-[681px]:flex-row min-[681px]:items-center min-[681px]:justify-between min-[681px]:p-7'>
          <div>
            <p className='m-0 mb-2 text-xs font-bold tracking-[0.14em] text-gilt uppercase'>Meet us in {location.city}</p>
            <p className='m-0 flex items-start gap-2 text-[15px] leading-[1.6] text-white/90 min-[681px]:text-base'>
              <MapPin size={18} aria-hidden='true' className='mt-[3px] shrink-0 text-gilt' />
              <span>
                <span className='font-semibold text-white'>{office.name}</span>, {office.address}
              </span>
            </p>
            <p className='m-0 mt-2 flex items-center gap-2 text-[15px] text-white/90'>
              <Phone size={16} aria-hidden='true' className='shrink-0 text-gilt' />
              <a href={`tel:${office.phone.replace(/[^0-9+]/g, '')}`} className='text-white underline decoration-white/40 underline-offset-4 hover:decoration-gilt'>
                {office.phone}
              </a>
            </p>
          </div>
          <a
            href={office.mapsUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex min-h-11 shrink-0 items-center gap-2 border border-gilt px-5 text-sm font-bold text-gilt transition-colors hover:bg-gilt hover:text-midnight focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gilt'
          >
            Get directions
            <ArrowRight size={16} aria-hidden='true' />
            <span className='sr-only'>(opens Google Maps)</span>
          </a>
        </div>
      )}
      <div className='grid gap-x-10 gap-y-8 min-[681px]:grid-cols-2'>
        {location.areaGroups.map(({ name, areas }) => (
          <div key={name}>
            <h3 className='m-0 mb-3 font-advisory-heading text-lg leading-[1.35] font-bold text-midnight'>{name}</h3>
            <ul className='m-0 flex list-none flex-wrap gap-2 p-0'>
              {areas.map((area) => {
                const href = SELL_PAGE_BY_NAME.get(area);
                return href ? (
                  <li key={area} className='flex'>
                    <LandingLink
                      href={href}
                      className={`${chipClass} underline decoration-advisory-rule underline-offset-4 transition-colors hover:border-gilt hover:decoration-gilt focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gilt`}
                    >
                      {area}
                    </LandingLink>
                  </li>
                ) : (
                  <li key={area} className={chipClass}>
                    {area}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

/* ── Location: sale and exit advisory ────────────────────────── */

const ADVISORY = [
  {
    href: '/exit/exit-planning',
    icon: Compass,
    title: 'Exit planning',
    text: 'Decide when and how to step away: a sale to an outside buyer, to your management team or to a family member, and what you need from it.',
    cta: 'Plan your exit',
  },
  {
    href: '/exit/sale-readiness',
    icon: ClipboardCheck,
    title: 'Pre-sale preparation',
    text: 'Find what would cut your price, such as reliance on you, untidy records or a short lease, and fix it before buyers look.',
    cta: 'Check your sale readiness',
  },
  {
    href: '/business-valuation',
    icon: Scale,
    title: 'Valuation and appraisal',
    text: 'A realistic view of what the business is worth today, and which changes would add the most value before a sale.',
    cta: 'Value your business',
  },
];

export function LocationAdvisory({ location }: { location: BrokerLocation }) {
  return (
    <SectionShell
      id='advisory'
      heading={`Business sale and exit advisory in ${location.city}`}
      intro={`Not ready to sell yet? As business sale advisors, we help ${location.city} owners plan an exit and prepare the business, often a year or more before it goes to market.`}
    >
      <ul className='m-0 grid list-none gap-5 p-0 min-[931px]:grid-cols-3 min-[931px]:gap-6'>
        {ADVISORY.map(({ href, icon: Icon, title, text, cta }) => (
          <li key={href}>
            <LandingLink
              href={href}
              className='group relative flex h-full flex-col overflow-hidden border border-advisory-rule bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-gilt hover:shadow-[0_22px_48px_-28px_rgba(15,22,35,0.55)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gilt motion-reduce:transition-none motion-reduce:hover:translate-y-0'
            >
              <span aria-hidden='true' className='lp-card-bar' />
              <Icon size={24} strokeWidth={1.75} aria-hidden='true' className='mb-4 text-gilt' />
              <h3 className={cardTitle}>{title}</h3>
              <p className={`${bodyText} mb-6`}>{text}</p>
              <span className='mt-auto inline-flex items-center gap-2 text-sm font-bold text-midnight'>
                {cta}
                <ArrowRight size={16} aria-hidden='true' className='lp-nudge' />
              </span>
            </LandingLink>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

/* ── Location: industries ────────────────────────────────────── */

/** The industry guide for this state if there is one, otherwise the national guide. */
function industryLinks(location: BrokerLocation) {
  const stateSlug = INDUSTRY_STATES.find((s) => s.name === location.state)?.slug;
  return location.industries.flatMap((slug) => {
    const industry = industryBySlug(slug);
    if (!industry) return [];
    const label = industryLabel(industry.page.h1);
    const local = stateSlug && industryStateCopy(slug, stateSlug);
    return [{
      href: local ? `/selling-a/${slug}/${stateSlug}` : `/selling-a/${slug}`,
      label: `Selling ${aOrAn(label)} ${lowerLabel(label)}${local ? ` in ${local.state.name}` : ''}`,
    }];
  });
}

export function LocationIndustries({ location }: { location: BrokerLocation }) {
  const links = industryLinks(location);
  if (!links.length) return null;
  return (
    <SectionShell
      id='industries'
      heading={`Industries we sell in ${location.city}`}
      intro='What buyers pay, what they check and how the sale runs, industry by industry.'
    >
      <ul className='m-0 grid list-none gap-x-10 gap-y-1 p-0 min-[681px]:grid-cols-2 min-[1121px]:grid-cols-3'>
        {links.map(({ href, label }) => (
          <li key={href} className='border-b border-advisory-rule'>
            <LandingTextLink href={href} className='flex min-h-12 items-center justify-between gap-3 text-[15px] no-underline'>
              {label}
              <ArrowRight size={16} aria-hidden='true' className='shrink-0 text-gilt' />
            </LandingTextLink>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

/* ── Location: other cities ──────────────────────────────────── */

const MAX_OTHER_LOCATIONS = 6;

/**
 * Nearest first: the parent city and sibling regions in the same state, then
 * the other capitals. Capped so the section stays a short, relevant list.
 */
function otherLocationsFor(current: string) {
  const self = BROKER_LOCATIONS.find(({ slug }) => slug === current);
  const sameState = BROKER_LOCATIONS.filter((l) => l.slug !== current && l.state === self?.state);
  const capitals = BROKER_CITIES.filter((l) => l.slug !== current && l.state !== self?.state);
  return [...sameState, ...capitals].slice(0, MAX_OTHER_LOCATIONS);
}

export function OtherLocations({ current }: { current: string }) {
  const others = otherLocationsFor(current);
  return (
    <SectionShell
      id='other-locations'
      heading='Business brokers nearby and in other cities'
      intro='The same senior-led, confidential process, wherever you are.'
    >
      <ul className='m-0 grid list-none gap-4 p-0 min-[681px]:grid-cols-3 min-[681px]:gap-5'>
        {others.map((location) => (
          <li key={location.slug}>
            <LocationCard location={location} />
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
