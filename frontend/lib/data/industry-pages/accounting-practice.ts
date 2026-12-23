import type { IndustryBenchmark } from '@/lib/data/industry-benchmarks';

/**
 * Accounting practice benchmarks. Australian practice-sale data for 2025–26
 * (DMY market data) puts metropolitan sales at roughly 1.1–1.3× gross
 * recurring fees, higher for practices over $1m in fees. The EBITDA multiple
 * shown is the conservative middle of broker guidance for owner-led practices;
 * larger firms bought by private-equity-backed groups can achieve more.
 * Price range and days are our working estimates. Review with CONTENT_UPDATED.
 *
 * Search demand (GSC, Sep–Dec 2026): "accounting firm valuation", "private
 * equity accounting firm valuation", "accounting firm broker",
 * "accountancy practice valuation", "accounting practice due diligence checklist".
 */
export const ACCOUNTING_PRACTICE: IndustryBenchmark = {
  name: 'Accounting Practice',
  multi: '3×–5×',
  price: '$300k–$5m',
  days: '90–180 days',
  demand: 'Very High',
  demandCol: '#166534',
  drivers: [
    'Recurring compliance fees',
    'Client retention & age profile',
    'Fee per client & pricing',
    'Staff capacity & tenure',
    'Practice software & workflow',
  ],
  insight:
    'Accounting practices with recurring compliance work, a broad and loyal client base and staff who do most of the work sell quickly, often to larger firms or groups backed by private equity. Practices that depend on one partner, or whose clients are ageing with the owner, sell for less and with more of the price deferred.',
  page: {
    slug: 'accounting-practice',
    h1: 'Selling an Accounting Practice in Australia',
    pageTitle: 'Sell an Accounting Practice: Valuation & Multiples',
    metaDescription:
      'What is an accounting practice worth in Australia? Fee and EBITDA multiples, private equity buyers, retention clauses and how to sell your firm.',
    covers: 'accounting',
    heroNote:
      'If you own a tax and accounting practice, a bookkeeping and BAS business or a multi-partner firm, this page covers how practices are valued today, who is buying them, and how retention clauses and handovers usually work.',
    intro:
      'Accounting practices in Australia generally sell for around 1.1× to 1.3× gross recurring fees, or 3× to 5× EBITDA, most often between $300,000 and $5 million, and typically take 90 to 180 days. Larger practices with recurring fees above $1 million attract the strongest interest, including from groups backed by private equity.',
    insightAside:
      'The old rule of "a dollar for every dollar of fees" is giving way to valuations built on profit. A practice with high fees but thin margins will not achieve the fee multiple it hears quoted, while a well-priced practice with efficient workflows can do better than it. Buyers increasingly ask for both numbers, and the gap between them tells them how well the practice is run.',
    timing:
      'Ninety to one hundred and eighty days is typical, and the sale itself is only part of it. Most practice sales include a handover of six to twenty-four months and a retention period, during which part of the price is adjusted for the fees that actually stay. Agreeing how that adjustment works takes as long as agreeing the price.',
    driverDetail: [
      'Annual compliance work, such as tax returns, financial statements, BAS and SMSF audits, is the core of a practice’s value because it recurs every year. Advisory and project fees are welcome, but buyers price them lower unless they are under ongoing agreements.',
      'Buyers look at how long clients have stayed and how old they are. A client base that is ageing with the owner, or concentrated in a few large groups, carries more risk than a broad mix of individuals, small businesses and entities. Retention history over three to five years matters more than the total number of clients.',
      'Average fee per client and recent pricing reviews show whether the practice charges what its work is worth. Many practices are under-priced. Lifting fees before a sale, carefully and with clients kept, can add to both the fee multiple and the profit.',
      'Qualified staff who prepare most of the work and know the clients are what let a buyer absorb the practice. Buyers will look at staff tenure, workloads and whether key people intend to stay, and some will want retention arrangements for them.',
      'Modern practice management and cloud accounting software, consistent workpapers and good file notes make a practice easier to integrate. Older systems or work held in the owner’s head reduce what buyers will pay.',
    ],
    transfer: {
      heading: 'Client consent, professional rules and retention clauses',
      body: [
        'Clients cannot be sold like stock. Each client needs to agree to the new firm acting for them, so a sale usually includes an introduction letter, a transition period and new engagement letters. Plan how and when clients are told with the buyer, because the way the handover is managed decides how many stay.',
        'Registered tax agents must meet Tax Practitioners Board requirements, and members of CPA Australia, Chartered Accountants ANZ or the IPA have professional obligations around confidentiality, client files and conflicts. The buyer needs the right registrations in their own name, and client records must be transferred in line with those rules and the Privacy Act.',
        'Most practice sales defer part of the price against retained fees, often measured twelve months after settlement. Agree exactly which fees count, how lost clients are treated and what happens if the buyer changes prices or services. The fairness of that clause matters as much as the headline multiple.',
      ],
    },
    buyerChecks: [
      {
        label: 'Fee analysis',
        detail: 'Fees by client, service type and year for at least three years, separating recurring compliance from one-off work.',
      },
      {
        label: 'Client base',
        detail: 'Number of clients and entities, age profile, the largest clients as a share of fees, and losses over recent years.',
      },
      {
        label: 'Work in progress and debtors',
        detail: 'Ageing of WIP and debtors, write-offs, and how billing and collection are managed.',
      },
      {
        label: 'Staff and capacity',
        detail: 'Who does the work, their qualifications and tenure, charge-out rates, and how much the principal does personally.',
      },
      {
        label: 'Systems and compliance',
        detail: 'Practice software, workpaper standards, TPB registrations, professional indemnity cover and any claims history.',
      },
    ],
    faqs: [
      {
        q: 'How much is my accounting practice worth?',
        a: 'Most practices sell for around 1.1× to 1.3× gross recurring fees, or about 3× to 5× EBITDA. Practices with more than $1 million in recurring fees, good margins and a strong team sit at the top. Small practices that depend on one principal sell nearer the bottom.',
      },
      {
        q: 'Do private equity firms buy accounting practices?',
        a: 'Yes. Groups backed by private equity have been buying Australian accounting firms, usually larger practices with strong recurring fees and a team that can run without the founder. They tend to value on EBITDA and often keep the vendor involved for a period after the sale.',
      },
      {
        q: 'What is a retention clause in a practice sale?',
        a: 'A part of the price, often paid twelve months after settlement, that is adjusted for the fees that actually stay with the new owner. It shares the risk of clients leaving between buyer and seller.',
      },
      {
        q: 'How long will I need to stay after selling my practice?',
        a: 'Usually six to twenty-four months. The handover is how client trust moves from you to the buyer, so a longer, well-planned transition generally means better retention and a smoother final payment.',
      },
      {
        q: 'Should I sell to another firm or merge?',
        a: 'It depends on your goals. An outright sale suits owners who want to exit. A merger can suit partners who want to keep working with more support and a later exit. We can compare both options with you.',
      },
      {
        q: 'Will my clients and staff find out before I am ready?',
        a: 'No. The practice is marketed without its name, every buyer signs a confidentiality agreement, and clients and staff are told only when a buyer is agreed and the handover plan is ready.',
      },
    ],
    reviewed: true,
  },
};
