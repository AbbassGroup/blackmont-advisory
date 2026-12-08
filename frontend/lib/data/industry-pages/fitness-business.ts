import type { IndustryBenchmark } from '@/lib/data/industry-benchmarks';

/**
 * Gym and fitness business benchmarks. Multiple is the conservative middle of
 * Australian broker and valuer guidance published in 2025–26 (independent
 * owner-operated gyms about 1.5×–3×; established, management-run gyms about
 * 3×–5× EBITDA; one reported large-format sale at about 4× EBITDA). Price
 * range reflects the fitness businesses Blackmont has taken to market and
 * published examples. Days to sell is our working estimate. Review with
 * CONTENT_UPDATED.
 */
export const FITNESS_BUSINESS: IndustryBenchmark = {
  name: 'Gym / Fitness',
  multi: '2×–4×',
  price: '$150k–$2.5m',
  days: '90–180 days',
  demand: 'Moderate',
  demandCol: '#d97706',
  drivers: [
    'Active members & retention',
    'Revenue per member',
    'Lease term & rent',
    'Equipment age & finance',
    'Coaches & management',
  ],
  insight:
    'Gyms and studios with steady direct-debit membership, low churn and a long lease attract owner-operators, multi-site operators and franchise groups. Equipment on finance, a short lease or an owner who coaches most classes pulls the value down.',
  page: {
    slug: 'gym-or-fitness-business',
    h1: 'Selling a Gym or Fitness Business in Australia',
    pageTitle: 'Sell a Gym or Fitness Business: Value & Multiples',
    metaDescription:
      'What is a gym or fitness studio worth in Australia? Typical multiples, price ranges, membership and lease issues, and how to sell your fitness business confidentially.',
    covers: 'gym and fitness',
    heroNote:
      'If you own a gym, a 24/7 club, a boutique studio such as pilates, yoga or HIIT, a personal training studio or a fitness franchise, this page covers what yours is likely worth, what buyers examine, and what moves the number up or down.',
    intro:
      'Gyms and fitness businesses in Australia generally sell for 2× to 4× earnings, most often between $150,000 and $2.5 million, and typically take 90 to 180 days. Established clubs with a manager, strong retention and a long lease sell at the top of the range; owner-coached studios sell nearer the bottom.',
    insightAside:
      'Buyers of fitness businesses are really buying a membership base and a lease. The questions that decide the price are how many members pay every week, how long they stay, and how many years are left on the premises. Revenue growth means little if churn is high or the lease ends in two years.',
    timing:
      'Ninety to one hundred and eighty days is typical. Buyers want to see membership data over time, landlords need to approve the lease transfer, and franchise sales need the franchisor’s approval of the buyer, which adds weeks.',
    driverDetail: [
      'Active paying members, how long they stay and how many cancel each month are the core of a gym’s value. Buyers want twelve to twenty-four months of membership data from your billing system, not a snapshot.',
      'Average revenue per member, and income from personal training, classes, supplements and other services, shows how well the business uses its members. A gym that earns well beyond base memberships is worth more.',
      'Fitness businesses need large spaces and expensive fit-outs, so the lease is critical. Buyers and lenders want enough remaining term, including options, and a rent the business can carry in a quieter year.',
      'Gym equipment is expensive and often financed or leased. Buyers check its age and condition, what is owed on it, and what will need replacing soon, and they adjust the price accordingly.',
      'A studio where the owner teaches most of the classes is a job, not an asset. Coaches who are staying, a manager running the floor and systems for bookings and billing make the business transferable.',
    ],
    transfer: {
      heading: 'Memberships, lease and franchise rules',
      body: [
        'Membership agreements and direct debits need to move to the buyer under the sale contract, and members should be told about the change. Some states, such as NSW, have a fitness industry code of practice that governs membership contracts, so check what applies in yours.',
        'Assigning the lease usually needs the landlord’s consent, and many fitness premises fall under the state’s retail leases legislation. Start the conversation with your landlord early, because a lease problem can delay settlement by weeks.',
        'If you own a franchised gym or studio, the franchisor usually has to approve the buyer, may require training and may charge a transfer fee, under the Franchising Code of Conduct and your franchise agreement.',
      ],
    },
    buyerChecks: [
      {
        label: 'Membership data',
        detail: 'Active members, joins and cancellations by month, average membership length and revenue per member for at least a year.',
      },
      {
        label: 'Revenue mix',
        detail: 'Memberships, personal training, classes and retail, and how much depends on individual trainers.',
      },
      {
        label: 'Lease',
        detail: 'Remaining term and options, rent and outgoings, make-good obligations and the landlord’s consent to assign.',
      },
      {
        label: 'Equipment and finance',
        detail: 'An equipment list with age and condition, and any finance or rental agreements attached to it.',
      },
      {
        label: 'Staff and coaches',
        detail: 'Who runs the business day to day, coach agreements and qualifications, and what the owner does personally.',
      },
    ],
    faqs: [
      {
        q: 'How much is my gym worth?',
        a: 'Most gyms and fitness businesses sell for about 2× to 4× earnings. Strong retention, a long lease and a manager in place push the multiple up. Owner-coached studios and equipment on finance pull it down.',
      },
      {
        q: 'How do buyers value a boutique fitness studio?',
        a: 'Mostly on membership and class data: how many members pay each week, how long they stay, and how full the classes are. Because studios often depend on a few coaches, buyers also want to know who is staying.',
      },
      {
        q: 'Can I sell my fitness franchise?',
        a: 'Yes, but the franchisor usually has to approve the buyer and may charge a transfer fee. Check your franchise agreement and talk to the franchisor before you go to market.',
      },
      {
        q: 'What happens to equipment on finance when I sell?',
        a: 'It is usually paid out at settlement from the sale proceeds, or the buyer takes over the finance with the lender’s approval. Either way, buyers deduct what is owed when they work out the price.',
      },
      {
        q: 'Have you sold fitness businesses?',
        a: 'Yes. We have taken fitness businesses to market, including multi-site boutique studios in Melbourne with more than ten years of trading and a fitness franchise in Perth.',
      },
      {
        q: 'Will my members find out I am selling?',
        a: 'Not until you are ready. The business is marketed without its name, every buyer signs a confidentiality agreement, and members are told once the sale is agreed.',
      },
    ],
    reviewed: true,
  },
};
