import type { IndustryBenchmark } from '@/lib/data/industry-benchmarks';

/**
 * Financial planning practice benchmarks. Australian 2025 market commentary
 * (Radar Results, Forte, Financial Standard) puts smaller practices at about
 * 1.5×–3× recurring revenue after the post-Royal Commission dip, and larger
 * practices (over ~$1m recurring revenue) at roughly 4×–6× normalised EBIT.
 * The EBITDA multiple shown is the conservative middle. Price range and days
 * are our working estimates. Review with CONTENT_UPDATED.
 *
 * Search demand (GSC, Sep–Dec 2026): "how to value an investment advisory
 * business", "financial planning practice valuation", "sell financial planning practice".
 */
export const FINANCIAL_PLANNING_PRACTICE: IndustryBenchmark = {
  name: 'Financial Planning',
  multi: '3×–5×',
  price: '$300k–$3m',
  days: '90–180 days',
  demand: 'High',
  demandCol: '#16a34a',
  drivers: [
    'Recurring advice fees',
    'Client age & retention',
    'Fee consent & service model',
    'Licensee & compliance record',
    'Adviser capacity & succession',
  ],
  insight:
    'Financial planning practices with ongoing fee arrangements, engaged clients and a clean compliance record attract strong demand from larger practices and licensees. Practices still reliant on legacy commissions, or with an ageing client base and one adviser, sell for less and usually with part of the price deferred.',
  page: {
    slug: 'financial-planning-practice',
    h1: 'Selling a Financial Planning Practice in Australia',
    pageTitle: 'Sell a Financial Planning Practice: Value & Multiples',
    metaDescription:
      'How are financial planning practices valued in Australia? Recurring revenue and EBIT multiples, licensing, client consent and how to sell.',
    covers: 'financial planning',
    heroNote:
      'If you own a financial planning, wealth management or investment advisory practice, or hold an authorised representative business under a licensee, this page covers how practices are valued, who buys them and what has to transfer.',
    intro:
      'Financial planning practices in Australia generally sell for around 1.5× to 3× recurring revenue, or 3× to 5× EBITDA, most often between $300,000 and $3 million, and typically take 90 to 180 days. Practices with more than $1 million in recurring revenue and well-documented ongoing fee arrangements achieve the highest values.',
    insightAside:
      'Smaller practices are usually priced on recurring revenue and larger ones on earnings, and the two methods meet once a practice reaches scale. Below that, the buyer is mainly buying clients. Above it, the buyer is buying a business with staff, systems and margins, and they will pay a multiple of profit for it.',
    timing:
      'Ninety to one hundred and eighty days is typical. Licensing steps, client consent to the new adviser and the renewal of ongoing fee arrangements all take time, and most sales include a handover period during which part of the price depends on the revenue retained.',
    driverDetail: [
      'Ongoing advice fees under current, signed arrangements are the heart of a practice’s value. Buyers check that every arrangement has been renewed and consented to on time, because revenue that is not properly documented may not survive the change of adviser.',
      'The age, wealth and engagement of clients matter. A book of retired clients drawing down their savings is worth less than one with clients still building wealth, and a practice that has kept its clients through the industry’s changes shows buyers the relationships are strong.',
      'How the practice serves clients, its fee levels and the number of clients per adviser show whether it is profitable and scalable. Buyers favour clear service tiers and fees that reflect the work, rather than legacy arrangements carried over for years.',
      'Buyers examine the licensee relationship, file reviews, complaints and any remediation history. A clean record and good file notes reduce the risk the buyer takes on and make the practice easier to move onto their licence.',
      'A practice with more than one adviser, or with paraplanners and support staff who know the clients, is easier to transfer. If you are the only adviser, plan a longer handover and a clear introduction of the buyer to each client.',
    ],
    transfer: {
      heading: 'Licensing, client consent and legacy revenue',
      body: [
        'The buyer must be able to give advice under an Australian Financial Services Licence, either their own or as an authorised representative of a licensee, and meet the education and registration standards for relevant providers. If you are an authorised representative, check what your licensee agreement says about selling the client book, including any buyer-of-last-resort or first-right terms.',
        'Clients are not transferred automatically. Each needs to agree to the new adviser, and ongoing fee arrangements need to be renewed or consented to under the new relationship. Client records must move in line with privacy law and the licensee’s requirements.',
        'Buyers price legacy commissions and grandfathered revenue low, because much of it has already been phased out. Ongoing fees under current arrangements are what they pay for, so moving clients onto clear fee-for-service arrangements well before a sale supports the price.',
      ],
    },
    buyerChecks: [
      {
        label: 'Revenue analysis',
        detail: 'Recurring revenue by client and service tier, with ongoing fee arrangement and consent dates, for at least three years.',
      },
      {
        label: 'Client profile',
        detail: 'Client ages, funds under advice, the largest clients as a share of revenue, and clients lost in recent years.',
      },
      {
        label: 'Compliance record',
        detail: 'Licensee audits and file reviews, complaints, breach reports and any remediation.',
      },
      {
        label: 'Advisers and staff',
        detail: 'Who services the clients, their qualifications and registration, and whether key staff will stay.',
      },
      {
        label: 'Licensee agreement',
        detail: 'Terms on selling the client book, buyer-of-last-resort arrangements, and any fees or exit conditions.',
      },
    ],
    faqs: [
      {
        q: 'How much is my financial planning practice worth?',
        a: 'Smaller practices usually sell for about 1.5× to 3× recurring revenue. Larger practices with more than $1 million in recurring revenue are more often valued on earnings, at roughly 3× to 6× EBIT or EBITDA. Clean ongoing fee arrangements and a younger client base push the value up.',
      },
      {
        q: 'How do you value an investment advisory business?',
        a: 'Start with the recurring revenue and the profit it produces, then adjust for client age and retention, fee arrangements, compliance history and how much depends on the principal adviser. Buyers usually apply a revenue multiple to smaller practices and an earnings multiple to larger ones.',
      },
      {
        q: 'Who buys financial planning practices?',
        a: 'Larger practices growing by acquisition, licensee-backed groups, accounting firms adding advice, and advisers buying their first practice. Practices that service higher-net-worth clients attract particular interest.',
      },
      {
        q: 'Do I need my licensee’s approval to sell?',
        a: 'Often, yes, if you are an authorised representative. Check your agreement for terms on selling your client book, including any buyer-of-last-resort or first-refusal rights, before you approach buyers.',
      },
      {
        q: 'How is the sale price usually paid?',
        a: 'Commonly part at settlement and part after a retention period of twelve months or so, adjusted for the revenue that stays with the new adviser. The detail of that adjustment matters as much as the headline multiple.',
      },
      {
        q: 'Will my clients find out before I am ready?',
        a: 'No. The practice is marketed without its name, every buyer signs a confidentiality agreement, and clients are introduced to the buyer only once the sale and handover plan are agreed.',
      },
    ],
    reviewed: true,
  },
};
