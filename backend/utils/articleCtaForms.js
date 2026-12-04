/**
 * The enquiry forms an article's primary CTA can open (Blog.primaryCta.formType).
 *
 * Each entry is the broker email's title plus the extra fields that form
 * collects, as [bodyKey, emailLabel] pairs. Name, phone, email and comments are
 * common to every form and handled by the route. The frontend mirrors this list
 * in `frontend/lib/article-cta.ts` — keep the two in step when adding a type.
 */
const ARTICLE_CTA_FORMS = {
  sell: {
    title: 'Selling Enquiry (Article CTA)',
    fields: [
      ['industry', 'Industry'],
      ['location', 'Location'],
      ['turnover', 'Annual Turnover'],
      ['timeframe', 'Timeframe to Sell'],
    ],
  },
  buy: {
    title: 'Buyer Enquiry (Article CTA)',
    fields: [
      ['industry', 'Industry Interest'],
      ['location', 'Preferred Location'],
      ['budget', 'Budget'],
      ['timeframe', 'Timeline to Buy'],
    ],
  },
  acquisition: {
    title: 'Acquisition Enquiry (Article CTA)',
    fields: [
      ['organisation', 'Organisation'],
      ['industry', 'Industry Preference'],
      ['dealSize', 'Target Deal Size / EBITDA'],
      ['location', 'Location Preference'],
    ],
  },
  valuation: {
    title: 'Valuation Enquiry (Article CTA)',
    fields: [
      ['industry', 'Industry'],
      ['location', 'Location'],
      ['turnover', 'Annual Turnover'],
      ['reason', 'Reason for Valuation'],
    ],
  },
  exit: {
    title: 'Exit Planning Enquiry (Article CTA)',
    fields: [
      ['industry', 'Industry'],
      ['turnover', 'Annual Turnover'],
      ['timeframe', 'Intended Exit Timeframe'],
    ],
  },
  general: {
    title: 'General Enquiry (Article CTA)',
    fields: [],
  },
};

const ARTICLE_CTA_FORM_TYPES = Object.keys(ARTICLE_CTA_FORMS);

module.exports = { ARTICLE_CTA_FORMS, ARTICLE_CTA_FORM_TYPES };
