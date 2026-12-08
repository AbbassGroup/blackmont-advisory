import type { IndustryBenchmark } from '@/lib/data/industry-benchmarks';

/**
 * Dental practice benchmarks. Multiple and price range are the conservative
 * middle of Australian broker and valuer guidance published in 2025–26
 * (owner-operated general practices about 3–5× normalised EBITDA; larger
 * multi-chair practices with associates higher; solo, principal-dependent
 * practices lower; a Perth broker reported an average sale price of about
 * $1.8m for practices averaging 3–4 chairs). Days to sell is our working
 * estimate, in line with allied health. Review with CONTENT_UPDATED.
 */
export const DENTAL_PRACTICE: IndustryBenchmark = {
  name: 'Dental Practice',
  multi: '3×–5×',
  price: '$500k–$3m',
  days: '120–180 days',
  demand: 'Very High',
  demandCol: '#166534',
  drivers: [
    'Production by dentist',
    'Associate retention',
    'Active patient recall base',
    'Chairs, imaging & equipment',
    'Health fund & fee mix',
  ],
  insight:
    'Dental practices attract individual dentists buying their first practice and corporate groups building networks. Practices with associates producing most of the work, a strong recall system and well-maintained equipment sell at the top of the range. A practice that depends on the principal’s own chair time sells nearer the bottom.',
  page: {
    slug: 'dental-practice',
    h1: 'Selling a Dental Practice in Australia',
    pageTitle: 'Sell a Dental Practice: Value & Multiples',
    metaDescription:
      'What is a dental practice worth in Australia? Typical EBITDA multiples, price ranges, what buyers check and how to sell your practice confidentially.',
    covers: 'dental',
    heroNote:
      'If you own a general dental practice, a multi-chair clinic or a specialist practice such as orthodontics or periodontics, this page covers what yours is likely worth, what buyers examine, and what moves the number up or down.',
    intro:
      'Dental practices in Australia generally sell for 3× to 5× normalised EBITDA, most often between $500,000 and $3 million, and typically take 120 to 180 days. Larger practices with several associate dentists can sell above that range; a practice that relies on one principal usually sells below it.',
    insightAside:
      'Before any multiple is applied, buyers take a market wage for the dentistry you do yourself out of the profit. A principal who produces most of the practice’s fees can find that the “real” earnings are far lower than the accounts suggest. The more of the production comes from associates and hygienists, the more of your profit a buyer will pay for.',
    timing:
      'One hundred and twenty to one hundred and eighty days is typical. The time goes on associate conversations, equipment and compliance checks, and the buyer’s finance: banks lend readily to dentists, but they still want to see production by practitioner and a lease that covers the loan. Practices with associate agreements signed and equipment records in order move faster.',
    driverDetail: [
      'Buyers want production and collections broken down by dentist and hygienist, usually for three years. It shows how much of the practice’s income depends on you, and whether associates are growing or shrinking their books.',
      'Associates on signed agreements, with sensible notice periods and restraints, are the single biggest protection of value. If a key associate could leave with patients the week after settlement, buyers price that in or walk away.',
      'The number of active patients on recall, and how reliably they come back, is the best measure of goodwill in dentistry. A practice with a well-run recall and reminder system holds its patients through a change of owner.',
      'Chairs, OPG and other imaging, sterilisation equipment and practice software are inspected closely. Old equipment is not a deal-breaker, but buyers will deduct what they expect to spend in the first few years.',
      'The mix of health fund patients, preferred provider arrangements, the Child Dental Benefits Schedule, public dental vouchers and private fees affects both margins and risk. Buyers check which arrangements belong to the practice and which to individual dentists.',
    ],
    transfer: {
      heading: 'Registration, radiation licences and patient records',
      body: [
        'Dentists are registered nationally through Ahpra and the Dental Board of Australia, and registration stays with the individual. Medicare provider numbers, used for the Child Dental Benefits Schedule, are issued per practitioner and per location, so any new dentist needs a number for your site.',
        'Dental X-ray and OPG equipment is regulated by each state’s radiation safety authority. The buyer usually needs the relevant licences or registrations in their own name before the equipment can be used, so this has to be sequenced before settlement.',
        'Health fund preferred provider agreements may be with the practice or with individual dentists, and some need the fund’s approval to continue under a new owner. Patient records carry privacy and retention obligations that continue after the sale, so the contract should cover how records pass to the buyer and how patients are told.',
      ],
    },
    buyerChecks: [
      {
        label: 'Production by practitioner',
        detail: 'Three years of production and collections for each dentist and hygienist, and how much comes from the principal.',
      },
      {
        label: 'Associate agreements',
        detail: 'Who is staying, on what percentage, with what notice period and restraint. Buyers often make key associates a condition.',
      },
      {
        label: 'Active patients and recall',
        detail: 'How many patients have visited in the last 18 to 24 months, and how many return for their recall appointments.',
      },
      {
        label: 'Equipment and compliance',
        detail: 'Age and service history of chairs and imaging, radiation licensing, and infection control and sterilisation compliance.',
      },
      {
        label: 'Lease and fit-out',
        detail: 'Remaining term and options, and whether the premises allow more chairs. Fit-out is expensive to move, so the lease matters more than in most sectors.',
      },
    ],
    faqs: [
      {
        q: 'How much is my dental practice worth?',
        a: 'Most Australian dental practices sell for about 3× to 5× normalised EBITDA, after a market wage is deducted for the dentistry you do yourself. Larger practices with associates can sell for more, and solo practices usually sell for less.',
      },
      {
        q: 'Is a dental practice valued on turnover or profit?',
        a: 'You will still hear rules of thumb based on a percentage of gross fees, but buyers and their banks now price practices on normalised EBITDA. Turnover tells a buyer little until they know how much of it the principal produces.',
      },
      {
        q: 'Should I sell to a corporate group or an individual dentist?',
        a: 'Corporate groups often pay well for larger practices that fit their network, but usually want you to keep working for several years and may tie part of the price to future production. An individual dentist may pay less but offers a cleaner exit. We approach both under a confidentiality agreement.',
      },
      {
        q: 'Do I have to keep working after I sell?',
        a: 'Usually for a period. Individual buyers often want three to twelve months of handover. Corporate buyers commonly ask the principal to stay on as a contracted dentist for several years.',
      },
      {
        q: 'Do health fund agreements transfer to the buyer?',
        a: 'Not automatically. Some preferred provider agreements are with the practice and some with individual dentists, and funds may need to approve a change of owner. Check each agreement before going to market.',
      },
      {
        q: 'What happens to my patient records when I sell?',
        a: 'They pass to the buyer under the sale contract, subject to privacy law and the record-keeping rules for health records. Patients should be told about the change of ownership. Plan the steps with your lawyer before settlement.',
      },
    ],
    reviewed: true,
  },
};
