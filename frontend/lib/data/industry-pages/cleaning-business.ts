import type { IndustryBenchmark } from '@/lib/data/industry-benchmarks';

/**
 * Cleaning business benchmarks. Multiple is the conservative middle of
 * Australian broker and valuer guidance published in 2025–26 (small
 * owner-operated businesses about 1.5×–2.5× owner earnings; contracted
 * commercial cleaners with employed staff about 3×–5× EBITDA). Price range
 * and days are our working estimates. Review with CONTENT_UPDATED.
 */
export const CLEANING_BUSINESS: IndustryBenchmark = {
  name: 'Cleaning',
  multi: '2×–4×',
  price: '$100k–$2m',
  days: '60–150 days',
  demand: 'High',
  demandCol: '#16a34a',
  drivers: [
    'Contract length & terms',
    'Client concentration',
    'Award & wage compliance',
    'Supervisors & staff retention',
    'Commercial vs residential mix',
  ],
  insight:
    'Commercial cleaning businesses with written contracts, a spread of clients and supervisors running the crews sell quickly and at the top of the range. Residential and owner-run businesses sell for less, because the income depends on the owner turning up.',
  page: {
    slug: 'cleaning-business',
    h1: 'Selling a Cleaning Business in Australia',
    pageTitle: 'Sell a Cleaning Business: Value & Multiples',
    metaDescription:
      'What is a cleaning business worth in Australia? Typical multiples, price ranges, contracts, award compliance and how to sell your cleaning business confidentially.',
    covers: 'cleaning',
    heroNote:
      'If you own a commercial, office, strata, medical, industrial or residential cleaning business, or a cleaning franchise, this page covers what yours is likely worth, what buyers examine, and what moves the number up or down.',
    intro:
      'Cleaning businesses in Australia generally sell for 2× to 4× earnings, most often between $100,000 and $2 million, and typically take 60 to 150 days. Commercial cleaners with written contracts and a supervised workforce sell at the top of the range; owner-operated residential businesses sell nearer the bottom.',
    insightAside:
      'A cleaning business is its contracts. Buyers will read every one, looking for how long it runs, whether the client can end it at short notice, and whether it can be assigned to a new owner. Two businesses with the same profit can sell for very different prices because one has three-year contracts and the other has handshake arrangements.',
    timing:
      'Sixty to one hundred and fifty days is typical. Smaller residential businesses can sell quickly; larger commercial businesses take longer because buyers review contracts, wage records and client relationships, and key clients may need to consent to the change of owner.',
    driverDetail: [
      'Written contracts with a fixed term, sensible notice periods and the right to assign are worth far more than month-to-month arrangements. Buyers also look at how often contracts have been renewed and when the big ones come up for tender.',
      'If one client provides a large share of revenue, losing it would change the business overnight. Buyers discount for concentration, so a spread of clients across sectors such as offices, strata, medical and education supports a better price.',
      'Underpayment under the Cleaning Services Award is a serious and common risk in the industry. Buyers check rates, penalty rates, timesheets and the use of subcontractors, and a clean wage record is a real selling point.',
      'Supervisors and long-serving cleaners who know the sites keep clients happy through a change of owner. A business where the owner still does the cleaning or manages every site personally is worth less.',
      'Commercial contracts produce steadier income than residential cleaning, which depends more on marketing and repeat bookings. Specialist work such as medical, industrial or post-construction cleaning can add margin and attract industry buyers.',
    ],
    transfer: {
      heading: 'Contracts, staff and franchise rules',
      body: [
        'Many cleaning contracts need the client’s consent to be assigned to a new owner, and some allow the client to end the contract on a change of control. Check every contract before going to market, and plan how key clients will be approached.',
        'Employees can transfer to the buyer under Fair Work transfer of business rules, carrying their entitlements. Subcontracting arrangements need checking against the sham contracting rules, because a buyer will not take on that risk.',
        'If you own a cleaning franchise or territory, the franchisor usually has to approve the buyer and may charge a transfer fee, under the Franchising Code of Conduct and your franchise agreement. Ask the franchisor about the process early.',
      ],
    },
    buyerChecks: [
      {
        label: 'Contracts',
        detail: 'Term, notice and termination clauses, assignment rights, pricing reviews and renewal history for every client.',
      },
      {
        label: 'Revenue by client',
        detail: 'Revenue and margin for each client and site, and how much comes from the top three.',
      },
      {
        label: 'Wages and award compliance',
        detail: 'Pay rates against the Cleaning Services Award, penalty rates, timesheets, super and any subcontractor arrangements.',
      },
      {
        label: 'Staff and supervision',
        detail: 'Who runs the crews, staff turnover, and how much the owner does personally.',
      },
      {
        label: 'Equipment, vehicles and insurance',
        detail: 'Condition and ownership of equipment and vehicles, any finance on them, and insurance and safety records.',
      },
    ],
    faqs: [
      {
        q: 'How much is my cleaning business worth?',
        a: 'Most cleaning businesses sell for about 2× to 4× earnings. Contracted commercial work, a spread of clients and supervisors in place push the multiple up. Owner-run and residential businesses sell nearer the bottom.',
      },
      {
        q: 'Do my cleaning contracts transfer to the buyer?',
        a: 'Only if the contract allows it or the client agrees. Many need consent to assign, and some can be ended on a change of owner. Review every contract before you go to market.',
      },
      {
        q: 'Who buys cleaning businesses?',
        a: 'Owner-operators wanting their first business, existing cleaning companies adding contracts, and larger facility services groups. Contracted commercial businesses attract all three.',
      },
      {
        q: 'Can I sell my cleaning franchise?',
        a: 'Yes, but the franchisor usually has to approve the buyer and may charge a transfer fee. Check your franchise agreement and talk to the franchisor early.',
      },
      {
        q: 'Have you sold cleaning businesses?',
        a: 'Yes. We have taken cleaning businesses to market, including a contract cleaning business with long-term commercial contracts, and we have marketed facility services businesses with recurring contracts.',
      },
      {
        q: 'Will my clients find out I am selling?',
        a: 'Not until you are ready. The business is marketed without its name, every buyer signs a confidentiality agreement, and key clients are approached only once a buyer is agreed.',
      },
    ],
    reviewed: true,
  },
};
