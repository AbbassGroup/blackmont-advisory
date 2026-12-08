import type { IndustryBenchmark } from '@/lib/data/industry-benchmarks';

/**
 * GP and medical practice benchmarks. Multiple and price range are the
 * conservative middle of Australian broker and valuer guidance published in
 * 2025–26 (owner-dependent and solo GP practices about 1.5–4× normalised
 * profit; established multi-doctor clinics about 3–6×, with some valuers
 * quoting higher for clinics that suit corporate roll-ups). Days to sell is
 * our working estimate. Review with CONTENT_UPDATED.
 */
export const MEDICAL_PRACTICE: IndustryBenchmark = {
  name: 'GP / Medical Practice',
  multi: '3×–6×',
  price: '$400k–$3m',
  days: '120–240 days',
  demand: 'Very High',
  demandCol: '#166534',
  drivers: [
    'Number of contracted doctors',
    'Doctor agreements & retention',
    'Billing mix & bulk billing',
    'Accreditation & incentives',
    'Payroll tax position',
  ],
  insight:
    'General practices and medical centres are bought by doctors, practice groups and private equity backed networks. Clinics with several long-serving contracted GPs, accreditation in place and a clear payroll tax position command the strongest multiples. Practices that rely on the owner-doctor sell for much less.',
  page: {
    slug: 'medical-practice',
    h1: 'Selling a Medical Practice in Australia',
    pageTitle: 'Sell a GP or Medical Practice: Value & Multiples',
    metaDescription:
      'What is a GP practice or medical centre worth in Australia? Typical multiples, price ranges, doctor contracts, payroll tax and how to sell confidentially.',
    covers: 'GP and medical',
    heroNote:
      'If you own a general practice, a medical centre, or a specialist or skin cancer clinic, this page covers what yours is likely worth, what buyers examine, and what moves the number up or down.',
    intro:
      'GP practices and medical centres in Australia generally sell for 3× to 6× normalised earnings, most often between $400,000 and $3 million, and typically take 120 to 240 days. Multi-doctor clinics that run without the owner sit at the top of the range; owner-dependent practices sell well below it.',
    insightAside:
      'Most medical centres are really a service business: contracted doctors pay the practice a share of their billings for rooms, staff and systems. Buyers are paying for that service income, so the question behind every valuation is simple. Will the doctors stay, and on what terms?',
    timing:
      'One hundred and twenty to two hundred and forty days is typical. Doctor conversations, accreditation, incentive payments and the payroll tax review all take time, and corporate buyers run detailed due diligence. Practices with signed doctor agreements and clean billing records move noticeably faster.',
    driverDetail: [
      'A clinic with six contracted GPs is worth far more than one with two at the same profit, because no single departure threatens the business. Buyers count doctors, their sessions per week and how long each has been at the practice.',
      'Doctor agreements set the service fee, notice period and restraint. Buyers read every one. Agreements that are out of date, unsigned or easy to walk away from are the most common reason a medical practice sells for less than expected.',
      'Bulk billing rates, private fees, after-hours work and procedural income all affect margins. Changes to Medicare bulk billing incentives make the mix a live question, so buyers want to see billings by type for at least two years.',
      'Accreditation against the RACGP Standards for General Practices is needed for Practice Incentives Program payments and is expected by most buyers. Lapsed accreditation, or incentive payments that will not continue, comes straight off the value.',
      'State revenue offices have reviewed whether payments to contracted doctors attract payroll tax, and the rules and any exemptions differ by state. Buyers now treat the payroll tax position as a standard due diligence item, and an unresolved exposure can stall a sale.',
    ],
    transfer: {
      heading: 'Doctors, provider numbers, accreditation and records',
      body: [
        'Doctors are registered through Ahpra, and Medicare provider numbers are issued per doctor and per location. Doctors who stay keep their numbers for the site; any new doctor needs one. If the practice relies on overseas-trained doctors, its Distribution Priority Area status affects who can be recruited.',
        'Accreditation, Practice Incentives Program registration and patients’ MyMedicare registrations are linked to the practice. A change of owner has to be notified, and the sale should be timed so incentive payments and accreditation carry on without a gap.',
        'Patient health records stay with the practice and carry privacy and retention obligations that continue after the sale. The contract should cover how records pass to the buyer, how patients are told, and how records are kept secure.',
      ],
    },
    buyerChecks: [
      {
        label: 'Doctor agreements and retention',
        detail: 'Every service or employment agreement, the fee split, notice periods and restraints, and which doctors have committed to stay.',
      },
      {
        label: 'Billings by doctor and type',
        detail: 'Two to three years of billings for each doctor, split by bulk billing, private, after-hours and procedures.',
      },
      {
        label: 'Payroll tax position',
        detail: 'How doctor arrangements are structured, any revenue office review, and whether exemptions or amnesties apply in your state.',
      },
      {
        label: 'Accreditation and incentives',
        detail: 'Current accreditation, Practice Incentives Program and other incentive payments, and whether they will continue after the sale.',
      },
      {
        label: 'Lease, premises and nurses',
        detail: 'Lease term and options, room for more doctors, and the practice nurses and support staff the clinic depends on.',
      },
    ],
    faqs: [
      {
        q: 'How much is my GP practice worth?',
        a: 'Most Australian GP practices and medical centres sell for about 3× to 6× normalised earnings. Multi-doctor clinics with long-serving contracted GPs sit at the top. A practice built around the owner-doctor’s own patients sells for much less.',
      },
      {
        q: 'What happens to the doctors when I sell my medical centre?',
        a: 'Contracted doctors are not employees, so they are free to leave unless their agreements say otherwise. Before going to market, make sure agreements are current and signed, and plan how and when key doctors will be told.',
      },
      {
        q: 'Does payroll tax affect the sale of my practice?',
        a: 'It can. State revenue offices have reviewed payroll tax on payments to contracted GPs, and the rules and exemptions differ by state. Buyers will ask about it, so get advice from your accountant on your position before you sell.',
      },
      {
        q: 'Do I need to stay on after selling?',
        a: 'Usually, if you practise there yourself. Corporate groups commonly ask an owner-doctor to keep working for several years, often with part of the price tied to their billings. Individual buyers typically want a shorter handover.',
      },
      {
        q: 'Will a corporate group pay more than a doctor buying their first practice?',
        a: 'Often, for larger clinics that fit their network. They also run longer due diligence and use more structured terms, such as payments tied to future billings, so compare offers on what you actually receive.',
      },
      {
        q: 'Does accreditation transfer with the practice?',
        a: 'Accreditation relates to the practice, but the accrediting agency and Services Australia need to be told about the change of owner. Time the sale so accreditation and incentive payments continue without a gap.',
      },
    ],
    reviewed: true,
  },
};
