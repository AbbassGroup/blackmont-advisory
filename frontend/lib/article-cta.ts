/**
 * Calls to action on blog / guide / case study articles.
 *
 * Primary CTA: a button that opens an enquiry form in a modal. The article
 * picks which form (`formType`); the backend mirrors these types and their
 * fields in `backend/utils/articleCtaForms.js` — keep the two in step.
 *
 * Secondary CTA: a plain link to a service page. Presets cover the standard
 * destinations; any site path or https URL is allowed.
 *
 * Both are optional. Articles saved before CTAs existed have neither, and
 * render no CTA block at all.
 */

export type ArticleCtaFormType = 'sell' | 'buy' | 'acquisition' | 'valuation' | 'exit' | 'general';

export type ArticlePrimaryCta = {
  formType: ArticleCtaFormType;
  /** Button text. Blank → the form type's default. */
  label?: string;
  /** Panel heading. Blank → the form type's default. */
  heading?: string;
  /** Panel supporting line. Blank → the form type's default. */
  text?: string;
};

export type ArticleSecondaryCta = { label: string; url: string };

export type ArticleCtaField = {
  /** Body key sent to the API — must match the backend's field keys. */
  name: string;
  label: string;
  placeholder: string;
};

export type ArticleCtaForm = {
  value: ArticleCtaFormType;
  /** Shown in the admin picker. */
  adminLabel: string;
  /** When to pick it — admin hint. */
  adminHint: string;
  defaultLabel: string;
  defaultHeading: string;
  defaultText: string;
  /** Modal title. */
  modalTitle: string;
  /** Extra fields beyond name / email / phone / comments. All optional. */
  fields: ArticleCtaField[];
  /** Nexar CRM business unit; null skips the CRM push (the email still goes). */
  businessUnit: 'Business Sellers' | 'Business Buyers' | null;
};

const INDUSTRY: ArticleCtaField = { name: 'industry', label: 'Industry', placeholder: 'e.g. Manufacturing' };
const LOCATION: ArticleCtaField = { name: 'location', label: 'Location', placeholder: 'e.g. Melbourne, VIC' };
const TURNOVER: ArticleCtaField = { name: 'turnover', label: 'Annual turnover', placeholder: 'e.g. $3M' };

export const ARTICLE_CTA_FORMS: ArticleCtaForm[] = [
  {
    value: 'sell',
    adminLabel: 'Selling a business',
    adminHint: 'Selling, preparing for sale, confidentiality, deal process.',
    defaultLabel: 'Discuss selling your business, confidentially',
    defaultHeading: 'Thinking about selling?',
    defaultText: 'Talk it through with a senior Blackmont advisor, privately and with no obligation.',
    modalTitle: 'Discuss selling your business',
    fields: [INDUSTRY, LOCATION, TURNOVER, { name: 'timeframe', label: 'Timeframe to sell', placeholder: 'e.g. Within 12 months' }],
    businessUnit: 'Business Sellers',
  },
  {
    value: 'buy',
    adminLabel: 'Buying a business',
    adminHint: 'Buying a business, due diligence, finding opportunities.',
    defaultLabel: 'Talk through buying a business',
    defaultHeading: 'Looking to buy a business?',
    defaultText: 'A senior Blackmont advisor can talk through what you are looking for, confidentially and with no pressure.',
    modalTitle: 'Discuss buying a business',
    fields: [
      { name: 'industry', label: 'Industry interest', placeholder: 'e.g. Professional services' },
      { name: 'location', label: 'Preferred location', placeholder: 'e.g. Sydney, NSW' },
      { name: 'budget', label: 'Budget', placeholder: 'e.g. $1M–$3M' },
      { name: 'timeframe', label: 'Timeline to buy', placeholder: 'e.g. 6–12 months' },
    ],
    businessUnit: 'Business Buyers',
  },
  {
    value: 'acquisition',
    adminLabel: 'Acquisition ($5M+, PE, family office)',
    adminHint: 'Larger acquisitions, private equity, family offices, strategic buyers.',
    defaultLabel: 'Discuss an acquisition',
    defaultHeading: 'Planning an acquisition?',
    defaultText: 'Speak privately with a senior Blackmont advisor about your acquisition criteria. No obligation.',
    modalTitle: 'Discuss an acquisition',
    fields: [
      { name: 'organisation', label: 'Organisation', placeholder: 'Company or fund name' },
      { name: 'industry', label: 'Industry preference', placeholder: 'e.g. Healthcare' },
      { name: 'dealSize', label: 'Target deal size / EBITDA', placeholder: 'e.g. $5M–$20M EV' },
      { name: 'location', label: 'Location preference', placeholder: 'e.g. Australia-wide' },
    ],
    businessUnit: 'Business Buyers',
  },
  {
    value: 'valuation',
    adminLabel: 'Business valuation',
    adminHint: 'What a business is worth, multiples, valuation methods.',
    defaultLabel: 'Talk through your valuation',
    defaultHeading: 'Want a clear view of what your business is worth?',
    defaultText: 'Our team can walk you through it, privately and with no obligation.',
    modalTitle: 'Discuss a business valuation',
    fields: [INDUSTRY, LOCATION, TURNOVER, { name: 'reason', label: 'Reason for valuation', placeholder: 'e.g. Planning a sale' }],
    businessUnit: 'Business Sellers',
  },
  {
    value: 'exit',
    adminLabel: 'Exit planning / sale readiness',
    adminHint: 'Succession, exit timing, getting a business sale-ready.',
    defaultLabel: 'Talk through your options with Blackmont',
    defaultHeading: 'Planning your exit?',
    defaultText: 'A confidential conversation with a senior advisor can help you plan the next steps, at your own pace.',
    modalTitle: 'Discuss your exit plans',
    fields: [INDUSTRY, TURNOVER, { name: 'timeframe', label: 'Intended exit timeframe', placeholder: 'e.g. 2–3 years' }],
    businessUnit: 'Business Sellers',
  },
  {
    value: 'general',
    adminLabel: 'General private discussion',
    adminHint: 'Anything that does not fit the options above.',
    defaultLabel: 'Start a private discussion',
    defaultHeading: 'Have a question about your situation?',
    defaultText: 'Start a confidential conversation with a senior Blackmont advisor. No obligation, no pressure.',
    modalTitle: 'Start a private discussion',
    fields: [],
    businessUnit: null,
  },
];

export const articleCtaForm = (type: ArticleCtaFormType | undefined | null): ArticleCtaForm =>
  ARTICLE_CTA_FORMS.find((f) => f.value === type) ?? ARTICLE_CTA_FORMS[ARTICLE_CTA_FORMS.length - 1];

/** Standard secondary-CTA destinations, matched to article topic. */
export const SECONDARY_CTA_PRESETS: Array<{ topic: string; label: string; url: string }> = [
  { topic: 'Selling', label: 'How we sell businesses', url: '/selling-a-business' },
  { topic: 'Buying', label: 'How we help buyers', url: '/buying-a-business' },
  { topic: 'Valuation', label: 'Business valuation', url: '/business-valuation' },
  { topic: 'Exit planning / sale readiness', label: 'Exit planning resources', url: '/exit' },
  { topic: 'Broker / advisor', label: 'Our business brokers', url: '/business-brokers' },
  // { topic: '$5M+ / PE / family office', label: 'View $5M+ acquisition opportunities', url: '/listings/exclusive-5m-acquisition-opportunities' },
  { topic: 'Further reading: guides', label: 'Read our guides', url: '/resources/guides' },
  { topic: 'Further reading: case studies', label: 'Read our case studies', url: '/resources/case-studies' },
];

export const BLACKMONT_PHONE = '1300 369 474';
export const BLACKMONT_PHONE_HREF = 'tel:1300369474';
export const BLACKMONT_EMAIL = 'info@blackmontadvisory.com';

/** A site path or http(s) URL — mirrors the backend check. */
export function isSafeCtaUrl(url: string): boolean {
  if (/^\/(?!\/)/.test(url)) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
