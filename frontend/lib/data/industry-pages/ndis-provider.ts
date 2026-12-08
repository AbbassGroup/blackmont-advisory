import type { IndustryBenchmark } from '@/lib/data/industry-benchmarks';

/**
 * NDIS provider benchmarks. Multiple is the conservative middle of Australian
 * broker and valuer guidance published in 2025–26 (most quote 2×–6× EBITDA,
 * higher for larger, compliant providers). Price range reflects the NDIS
 * businesses Blackmont has taken to market. Days to sell is our working
 * estimate. Review with CONTENT_UPDATED.
 */
export const NDIS_PROVIDER: IndustryBenchmark = {
  name: 'NDIS Provider',
  multi: '2.5×–5×',
  price: '$300k–$3m',
  days: '120–240 days',
  demand: 'High',
  demandCol: '#16a34a',
  drivers: [
    'Registration & audit history',
    'Participant numbers & retention',
    'Support mix (SIL, core, therapy)',
    'Workforce & screening',
    'Owner dependence',
  ],
  insight:
    'Registered NDIS providers with a clean audit history, a spread of participants and a management team in place attract operators and investors building scale. Buyers price in the risk of policy and pricing changes, so documented compliance and steady participant numbers matter more than headline revenue.',
  page: {
    slug: 'ndis-provider',
    h1: 'Selling an NDIS Business in Australia',
    pageTitle: 'Sell an NDIS Business: Value & Multiples',
    metaDescription:
      'What is an NDIS business worth? Typical multiples, price ranges, registration and audit issues, and how to sell your NDIS provider business confidentially.',
    covers: 'NDIS',
    heroNote:
      'If you own a registered NDIS provider, including core supports, Supported Independent Living, community participation, support coordination or therapy services, this page covers what yours is likely worth, what buyers examine, and what moves the number up or down.',
    intro:
      'NDIS businesses in Australia generally sell for 2.5× to 5× EBITDA, most often between $300,000 and $3 million, and typically take 120 to 240 days. Larger providers with strong compliance and a management team can sell above that range; owner-run providers sell nearer the bottom.',
    insightAside:
      'Revenue in an NDIS business is set by participants’ plans and the NDIS price limits, not by the owner. Buyers therefore look past growth and ask two questions: will the participants stay, and will the business pass its next audit? A provider that can answer both with documents, not assurances, sells for a much better multiple.',
    timing:
      'One hundred and twenty to two hundred and forty days is typical. The time goes on compliance due diligence, the registration pathway for the buyer, and planning how participants and their families are told. A share sale, where the registered entity stays the same, can be quicker than an asset sale, but it brings the entity’s full history with it.',
    driverDetail: [
      'Registration with the NDIS Quality and Safeguards Commission, the registration groups you hold and your audit outcomes are the foundation of value. Open non-conformities, complaints or reportable incidents without clear follow-up will reduce the price or stop the sale.',
      'Buyers look at how many participants you support, how long they have stayed, and how much of your revenue comes from the largest few. A provider that depends on a handful of high-funding participants carries more risk than one with a broad base.',
      'Supported Independent Living, core supports, community participation, support coordination and therapy have different margins, staffing needs and risks. Buyers value the mix, and they look closely at SIL rosters, vacancies and the housing arrangements behind them.',
      'Staff with current NDIS Worker Screening Checks, training records and low turnover make the business transferable. Heavy reliance on agency staff or a few long-serving support workers is a risk buyers will price.',
      'If the owner holds the key relationships with participants, families and support coordinators, or runs rostering and compliance personally, the value drops. A coordinator or operations manager who stays after the sale is worth a lot.',
    ],
    transfer: {
      heading: 'Registration, participants and workforce',
      body: [
        'NDIS registration is held by the provider entity and does not transfer in an asset sale. The buyer must already be registered for the right registration groups, or be ready to become registered, before taking over services. In a share sale the entity keeps its registration, and the NDIS Commission needs to be told about changes to key personnel.',
        'Participants choose their providers, so service agreements cannot simply be assigned. They and their families should be told about the change in a planned way, and service agreements updated with the new owner. Handled well, most participants stay.',
        'Employees can transfer to the buyer under Fair Work transfer of business rules, with their screening checks, which belong to each worker. Accommodation used for Supported Independent Living is often leased or owned separately, so the property arrangements need their own plan.',
      ],
    },
    buyerChecks: [
      {
        label: 'Registration and audits',
        detail: 'Registration groups held, recent audit reports, any non-conformities and how they were closed.',
      },
      {
        label: 'Participants and plans',
        detail: 'Number of participants, length of time with you, revenue by participant, and how much comes from the top five.',
      },
      {
        label: 'Incidents and complaints',
        detail: 'Incident and complaint registers, reportable incidents and how each was handled.',
      },
      {
        label: 'Workforce',
        detail: 'Headcount, Worker Screening Checks, training, award compliance, agency use and staff turnover.',
      },
      {
        label: 'Claims and pricing',
        detail: 'Claiming accuracy against the NDIS price limits, any payment reviews, and how sensitive margins are to price changes.',
      },
    ],
    faqs: [
      {
        q: 'How much is my NDIS business worth?',
        a: 'Most NDIS businesses sell for about 2.5× to 5× EBITDA. Clean audits, a broad participant base and a management team push the multiple up. Owner dependence and compliance gaps push it down.',
      },
      {
        q: 'Does my NDIS registration transfer to the buyer?',
        a: 'Not in an asset sale. The buyer needs their own registration for the right groups. In a share sale the entity keeps its registration, but the NDIS Commission must be told about changes to key personnel.',
      },
      {
        q: 'Should I sell shares or assets?',
        a: 'A share sale keeps the registration and contracts in place but passes the company’s full history to the buyer, so their due diligence is deeper. An asset sale is cleaner for the buyer but needs registration and participant agreements in place first. Get legal and tax advice on both.',
      },
      {
        q: 'How do changes to the NDIS affect the value of my business?',
        a: 'Buyers factor in the risk of changes to pricing and rules. Providers that operate comfortably within the current price limits, with documented compliance and a spread of support types, are less exposed and sell better.',
      },
      {
        q: 'Have you sold NDIS businesses?',
        a: 'Yes. We have taken NDIS providers to market in Victoria and Queensland, including a fully managed provider and one supporting participants across three states.',
      },
      {
        q: 'Will my participants know the business is for sale?',
        a: 'Not until the right time. The business is marketed without its name, every buyer signs a confidentiality agreement, and participants are told once the sale is agreed, in a way that protects their continuity of support.',
      },
    ],
    reviewed: true,
  },
};
