import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';
import { LandingTextLink } from '@/components/landing/presentation';
import { SectionShell, bodyText, cardTitle } from '@/components/landing/tabbed-page/section-shell';
import { FaqSection, type Faq } from '@/components/landing/tabbed-page/faq-section';
import { ClosingCta } from '@/components/landing/tabbed-page/closing-cta';
import { ListingsStrip, findListings } from '@/components/landing/listings-strip';
import { INDUSTRY_LISTING_TERMS } from '@/lib/listings';
import { IndustryBanner } from '../[industry]/_components/banner';
import { industryBySlug } from '@/lib/data/industry-benchmarks';
import { industryStateLinks } from '@/lib/data/industry-states';
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, itemListJsonLd } from '@/lib/seo';

/**
 * Hub for the healthcare industry guides (dental, GP / medical, allied health,
 * NDIS). Search demand: "sell my healthcare business", "health practice brokers".
 * It compares the sectors and covers what they share (practitioners, billing,
 * registrations, records), and sends the sector-specific detail to each guide
 * instead of repeating it.
 */

const PATH = '/selling-a/healthcare-business';
const TITLE = 'Selling a Healthcare Business in Australia';
const DESCRIPTION =
  'Selling a healthcare business in Australia? Valuation multiples, buyers and transfer rules for dental, GP, allied health and NDIS practices, in one place.';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: 'Sell a Healthcare Business or Practice in Australia',
  description: DESCRIPTION,
});

const CRUMBS = [
  { name: 'Home', path: '' },
  { name: 'What businesses sell for', path: '/selling-a' },
  { name: TITLE, path: PATH },
];

// Spans of the four sector guides (dental 3–5×, GP 3–6×, allied 3–5×, NDIS 2.5–5×).
// Update if those benchmarks change.
const HEADLINE = [
  { label: 'Typical multiple', value: '2.5×–6×' },
  { label: 'Typical sale price', value: '$300k–$3m' },
  { label: 'Time to sell', value: '90–240 days' },
  { label: 'Buyer demand', value: 'Very High' },
];

const SECTORS = [
  {
    slug: 'dental-practice',
    text: 'General and specialist dental practices, from single-chair surgeries to multi-dentist clinics. Corporate dental groups and dentists buying their own practice are both active buyers.',
  },
  {
    slug: 'medical-practice',
    text: 'General practices and medical centres. Buyers look closely at doctor agreements, the billing mix and payroll tax on contractor arrangements.',
  },
  {
    slug: 'allied-health-practice',
    text: 'Physiotherapy, podiatry, psychology, chiropractic and other allied health clinics, valued on practitioner retention and the strength of referrals.',
  },
  {
    slug: 'ndis-provider',
    text: 'Registered NDIS providers, from support coordination and therapy to supported independent living, valued on participants, plan funding and audit history.',
  },
];

const BUYER_CHECKS = [
  {
    title: 'Will the practitioners stay?',
    text: 'Patients follow clinicians. Buyers check how many practitioners there are, their agreements and restraints, and whether the owner is the main source of revenue.',
  },
  {
    title: 'Where the revenue comes from',
    text: 'Medicare and bulk billing, private fees, health funds, NDIS plans and other funding behave differently. Buyers want the mix, and how exposed the practice is to any one source.',
  },
  {
    title: 'Registrations and accreditation',
    text: 'AHPRA registration, practice accreditation and NDIS registration have to be in order, and some must be reissued to the new owner. Gaps or audit findings slow a sale down.',
  },
  {
    title: 'Contractor and service entity structures',
    text: 'Many practices pay clinicians through service or tenant arrangements. Buyers will test how those structures sit with payroll tax rulings and employment law.',
  },
  {
    title: 'Patient records and privacy',
    text: 'Records must move under the Privacy Act and any state health records law, with patients told of the change. A clear plan for records reassures buyers.',
  },
];

const BUYERS = [
  {
    title: 'Corporate healthcare groups',
    text: 'Dental, medical and allied health groups buying practices to grow their networks. They often pay well, ask the vendor to keep practising for several years and tie part of the price to performance.',
  },
  {
    title: 'Private equity platforms',
    text: 'Investor-backed groups building scale in a sector. They look for larger practices with several practitioners, good systems and room to grow.',
  },
  {
    title: 'Practitioners buying in',
    text: 'Clinicians who want to own their own practice, often already working in the area. They usually want a cleaner handover and may need finance.',
  },
  {
    title: 'Neighbouring practices',
    text: 'Nearby owners expanding or merging, who can absorb patients and staff. They know the local market and can move quickly.',
  },
];

const FAQS: Faq[] = [
  {
    q: 'What is a healthcare business worth?',
    a: 'Most healthcare practices sell for between 2.5× and 6× EBITDA, depending on the sector, the size of the practice and how much of the revenue depends on the owner. Dental and GP practices with several practitioners sit towards the top; single-practitioner and NDIS businesses with concentrated funding sit lower.',
    link: { href: '/business-valuation', label: 'Get a business valuation' },
  },
  {
    q: 'Should I sell to a corporate group or another practitioner?',
    a: 'Corporate groups often pay more upfront but usually ask you to keep working for several years, with part of the price tied to results. A practitioner buyer may pay less but give you a cleaner exit. The right choice depends on how long you want to keep practising.',
  },
  {
    q: 'Do I need to keep working after selling my practice?',
    a: 'Often, yes. Most buyers of practitioner-led businesses ask the vendor to stay for a period, from a few months to three to five years in corporate deals, so patients and referrers stay with the practice.',
  },
  {
    q: 'How do patient records transfer when a practice is sold?',
    a: 'Records must be handled under the Privacy Act and any state health records law. Patients are usually told about the change of ownership, and the buyer takes custody of the records under a written agreement.',
  },
  {
    q: 'Does payroll tax apply to contractor practitioners?',
    a: 'It can. State revenue offices have treated payments to contractor doctors and other practitioners as wages under some arrangements, and buyers will check your exposure. Get advice on your structure before you sell.',
    link: { href: '/selling-a/medical-practice', label: 'Selling a medical practice' },
  },
  {
    q: 'Will my staff and patients find out I am selling?',
    a: 'Not until you are ready. The practice is marketed without its name, every buyer signs a confidentiality agreement, and staff and patients are told at a time agreed with the buyer.',
  },
];

export default async function HealthcareBusinessPage() {
  const listings = await findListings({ terms: INDUSTRY_LISTING_TERMS['healthcare-business'] });
  const sectors = SECTORS.map(({ slug, text }) => {
    const match = industryBySlug(slug);
    if (!match) throw new Error(`Healthcare hub: unknown industry "${slug}"`);
    const label = match.page.h1.replace(/^Selling an? /, '').replace(/ in Australia$/, '');
    return { ...match, text, label, states: industryStateLinks(slug, match.name) };
  });

  const jsonLd = [
    breadcrumbJsonLd(CRUMBS),
    itemListJsonLd(
      'Selling a healthcare business by sector',
      sectors.map(({ page }) => ({
        name: page.h1,
        description: page.metaDescription,
        path: `/selling-a/${page.slug}`,
      })),
    ),
    faqJsonLd(FAQS),
  ];

  return (
    <div className='min-h-screen bg-white'>
      <JsonLd data={jsonLd} />

      <IndustryBanner
        title={TITLE}
        intro='Healthcare businesses in Australia generally sell for 2.5× to 6× EBITDA, most often between $300,000 and $3 million, and take 90 to 240 days. Where yours lands depends on the sector, the number of practitioners and how much of the revenue relies on you.'
        note='This guide compares dental, GP and medical, allied health and NDIS businesses, and covers what every healthcare sale has in common: practitioners, funding, registrations and patient records.'
        crumbs={CRUMBS}
        headline={HEADLINE}
      />

      <SectionShell
        id='sectors'
        heading='Healthcare businesses we sell'
        intro='Each sector has its own buyers, multiples and transfer rules. Start with the guide for yours.'
      >
        <ul role='list' className='m-0 grid list-none gap-4 p-0 min-[681px]:grid-cols-2 min-[681px]:gap-6'>
          {sectors.map(({ page, multi, price, days, text, label, states }) => (
            <li key={page.slug} className='flex flex-col border-t-2 border-gilt bg-canvas p-6 min-[681px]:p-7'>
              <h3 className={cardTitle}>
                <LandingTextLink href={`/selling-a/${page.slug}`} className='no-underline'>
                  {label}
                </LandingTextLink>
              </h3>
              <p className='m-0 mb-4 text-sm font-semibold text-midnight'>
                {multi.trim()} · {price} · {days}
              </p>
              <p className={`${bodyText} mb-5`}>{text}</p>
              <LandingTextLink
                href={`/selling-a/${page.slug}`}
                className='group mt-auto inline-flex min-h-11 items-center gap-2 font-semibold'
              >
                {page.h1.replace(/ in Australia$/, '')}
                <ArrowRight
                  size={16}
                  aria-hidden='true'
                  className='text-gilt transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none'
                />
              </LandingTextLink>
              {states.length > 0 && (
                <p className='m-0 mt-2 text-[15px] leading-[1.7] text-ink'>
                  By state:{' '}
                  {states.map((s, i) => (
                    <span key={s.href}>
                      {i > 0 && ', '}
                      <LandingTextLink href={s.href}>{s.stateAbbr}</LandingTextLink>
                    </span>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell
        id='buyer-checks'
        tone='canvas'
        heading='What healthcare buyers look at'
        intro='Whatever the sector, these five questions decide most of the price and the timetable.'
      >
        <ul role='list' className='m-0 grid list-none gap-4 p-0 min-[681px]:grid-cols-2 min-[681px]:gap-6 min-[1121px]:grid-cols-3'>
          {BUYER_CHECKS.map(({ title, text }) => (
            <li key={title} className='border border-advisory-rule bg-white p-6'>
              <h3 className={cardTitle}>{title}</h3>
              <p className={bodyText}>{text}</p>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell
        id='buyers'
        heading='Who buys healthcare businesses'
        intro='Healthcare attracts more kinds of buyer than most industries, and they pay in different ways.'
      >
        <ul role='list' className='m-0 grid list-none gap-4 p-0 min-[681px]:grid-cols-2 min-[681px]:gap-6'>
          {BUYERS.map(({ title, text }) => (
            <li key={title} className='border-l-[3px] border-gilt bg-canvas p-6'>
              <h3 className={cardTitle}>{title}</h3>
              <p className={bodyText}>{text}</p>
            </li>
          ))}
        </ul>
        <p className={`${bodyText} mt-8 max-w-[960px]`}>
          We run healthcare sales confidentially and can approach several kinds of buyer in one
          process, so you can compare upfront price, earn-outs and how long you stay on. See{' '}
          <LandingTextLink href='/selling-a-business'>how we sell a business</LandingTextLink>.
        </p>
      </SectionShell>

      <ListingsStrip
        listings={listings}
        tone='canvas'
        intro='Healthcare businesses we have listed and sold. Business names stay confidential.'
      />

      <FaqSection
        tone={listings.length ? 'white' : 'canvas'}
        faqs={FAQS}
        heading='Selling a healthcare business: FAQs'
        intro='What practice owners ask us most before they sell.'
      />

      <ClosingCta
        heading='Thinking about selling your practice?'
        text='Start with a confidential conversation and a realistic valuation.'
        enquireHref='/selling-a-business#enquire'
      />
    </div>
  );
}
