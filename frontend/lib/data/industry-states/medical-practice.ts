import type { IndustryStateSet } from './types';

/**
 * GP and medical practice sales by state. Benchmarks (3×–6× normalised
 * earnings, $400k–$3m, 120–240 days) come from the national page; this copy
 * covers each state's market, payroll tax, records and lease rules. Payroll tax
 * rules for contracted GPs change often, so the copy names the revenue office
 * and tells owners to check the current position rather than quoting it.
 */
export const MEDICAL_PRACTICE: IndustryStateSet = {
  victoria: {
    keyword: 'sell a gp practice melbourne',
    keywords: ['sell medical practice melbourne', 'sell medical centre victoria', 'gp practice for sale melbourne', 'medical practice broker melbourne'],
    title: 'Sell a GP or Medical Practice in Melbourne | Blackmont',
    description:
      'Selling a GP practice or medical centre in Melbourne or Victoria? What clinics sell for, doctor contracts, payroll tax, records and how a private sale works.',
    h1: 'Selling a Medical Practice in Melbourne and Victoria',
    intro:
      'GP practices and medical centres in Victoria generally sell for 3× to 6× normalised earnings, most often between $400,000 and $3 million, and take around 120 to 240 days to sell. Multi-doctor clinics in Melbourne attract doctors, practice groups and private equity backed networks.',
    points: [
      'Melbourne advisor based in Toorak',
      'Confidential sale, doctors told on your timing',
      'Doctor agreements reviewed before market',
      'Licensed business agent, BLA 092153L',
    ],
    imageAlt: 'Melbourne office buildings representing sell a GP or medical practice in Victoria with Blackmont Advisory',
    marketHeading: 'The GP and medical practice market in Victoria',
    market: [
      'Victoria has a broad market for general practices, medical centres and specialist clinics, across Melbourne’s suburbs and growth corridors and in regional centres such as Geelong, Ballarat and Bendigo.',
      'Practice groups and private equity backed networks focus on clinics with several contracted GPs, accreditation in place and a clear payroll tax position. Doctors buying their first practice often look at smaller clinics where they can build a list.',
      'Victorian buyers will read every doctor agreement and ask about payroll tax. We help you get both in order before your practice goes to market.',
    ],
    transfer: {
      heading: 'Victorian payroll tax, records and lease rules',
      body: [
        'The State Revenue Office Victoria has reviewed whether payments to contracted GPs attract payroll tax, and Victoria now exempts the bulk-billed share of GP payments. The position depends on how your doctor agreements work, so get current advice from your accountant before going to market.',
        'Patient records are covered by the Health Records Act 2001 (Vic) as well as the federal Privacy Act 1988. The sale should set out how records pass to the buyer, how patients are told and how records are kept secure.',
        'Many clinics in shopping centres and retail strips fall under the Retail Leases Act 2003 (Vic), and assigning the lease usually needs the landlord’s consent. Buyers want enough term to recruit and keep doctors.',
      ],
    },
    faqs: [
      {
        q: 'How much is my Melbourne GP practice worth?',
        a: 'Most Victorian GP practices and medical centres sell for about 3× to 6× normalised earnings. The number of contracted doctors, how long they have stayed and how much depends on you decide where you land. We start with a confidential appraisal.',
      },
      {
        q: 'Does Victorian payroll tax affect the sale of my medical centre?',
        a: 'It can. The State Revenue Office has reviewed payments to contracted GPs, and the bulk-billed share of GP payments is now exempt. Buyers will ask, so confirm your position with your accountant before you sell.',
      },
      {
        q: 'When should I tell my doctors I am selling?',
        a: 'Usually once a serious buyer is identified, and before they commit. Key doctors may need to meet the buyer. We plan the timing with you so the sale stays confidential for as long as possible.',
      },
      {
        q: 'Who buys medical centres in Melbourne?',
        a: 'Doctors buying their own practice, existing practice owners adding a site, and corporate and private equity backed groups. We approach the ones that suit your clinic under a confidentiality agreement.',
      },
    ],
  },

  'new-south-wales': {
    keyword: 'sell a gp practice sydney',
    keywords: ['sell medical practice sydney', 'sell medical centre nsw', 'gp practice for sale sydney', 'medical practice broker sydney'],
    title: 'Sell a GP or Medical Practice in Sydney | Blackmont',
    description:
      'Selling a GP practice or medical centre in Sydney or NSW? What clinics sell for, doctor contracts, NSW payroll tax and records rules, and how to sell.',
    h1: 'Selling a Medical Practice in Sydney and New South Wales',
    intro:
      'GP practices and medical centres in NSW generally sell for 3× to 6× normalised earnings, most often between $400,000 and $3 million, and take around 120 to 240 days to sell. Sydney has the largest pool of practice buyers in Australia.',
    points: [
      'Buyers from Sydney and across Australia',
      'Confidential sale, doctors told on your timing',
      'Doctor agreements reviewed before market',
      'One senior advisor from start to settlement',
    ],
    imageAlt: 'Sydney office buildings representing sell a GP or medical practice in NSW with Blackmont Advisory',
    marketHeading: 'The GP and medical practice market in NSW',
    market: [
      'NSW has Australia’s largest general practice market, from CBD and eastern suburbs clinics to large medical centres in Western Sydney and practices in Newcastle, Wollongong, the Central Coast and regional towns.',
      'Corporate and private equity backed groups are active buyers of multi-doctor clinics in Sydney. In regional NSW, recruiting doctors is often the biggest challenge, so a stable team adds real value.',
      'We work with NSW owners by phone and video and meet in person when the deal needs it. Your practice is presented to buyers across Australia, under a confidentiality agreement.',
    ],
    transfer: {
      heading: 'NSW payroll tax, records and lease rules',
      body: [
        'Payroll tax on payments to contracted doctors has been a live issue in NSW since court decisions involving medical centres, and NSW now offers a payroll tax rebate to practices that bulk bill most of their GP services. The position depends on how your doctor agreements work, so get current advice from your accountant before going to market.',
        'Patient records are covered by the Health Records and Information Privacy Act 2002 (NSW) as well as the federal Privacy Act 1988. The NSW Act has specific rules when a practice is sold, including notifying patients.',
        'Clinics in shopping centres and retail strips often fall under the Retail Leases Act 1994 (NSW), and assigning the lease usually needs the landlord’s consent. Confirm your term and options early.',
      ],
    },
    faqs: [
      {
        q: 'How much is my Sydney GP practice worth?',
        a: 'Most NSW GP practices and medical centres sell for about 3× to 6× normalised earnings. Multi-doctor clinics with long-serving GPs and a clear payroll tax position sit at the top. We start with a confidential appraisal.',
      },
      {
        q: 'Will buyers ask about payroll tax in NSW?',
        a: 'Yes. It is now a standard due diligence question for NSW medical practices. Confirm your position with your accountant before going to market, so it does not stall the sale.',
      },
      {
        q: 'Is it harder to sell a regional GP practice in NSW?',
        a: 'It can take longer, because buyers worry about recruiting doctors. Signed doctor agreements, accreditation and a clear plan for recruitment make a regional practice much easier to sell.',
      },
      {
        q: 'Do you have an office in Sydney?',
        a: 'No. Our office is in Melbourne. We work with NSW practice owners by phone and video, meet in person when a deal needs it, and reach buyers across Australia.',
      },
    ],
  },

  queensland: {
    keyword: 'sell a gp practice brisbane',
    keywords: ['sell medical practice brisbane', 'sell medical centre queensland', 'gp practice for sale gold coast', 'medical practice broker brisbane'],
    title: 'Sell a GP or Medical Practice in Brisbane | Blackmont',
    description:
      'Selling a GP practice or medical centre in Brisbane or Queensland? What clinics sell for, doctor contracts, payroll tax, records and how to sell.',
    h1: 'Selling a Medical Practice in Brisbane and Queensland',
    intro:
      'GP practices and medical centres in Queensland generally sell for 3× to 6× normalised earnings, most often between $400,000 and $3 million, and take around 120 to 240 days to sell. Population growth in South East Queensland keeps demand strong.',
    points: [
      'Buyers from Queensland and interstate',
      'Confidential sale, doctors told on your timing',
      'Doctor agreements reviewed before market',
      'One senior advisor from start to settlement',
    ],
    imageAlt: 'Office buildings representing sell a GP or medical practice in Queensland with Blackmont Advisory',
    marketHeading: 'The GP and medical practice market in Queensland',
    market: [
      'Queensland’s general practice market is centred on South East Queensland, across Brisbane, the Gold Coast, the Sunshine Coast, Ipswich and Logan, with established clinics in Toowoomba, Townsville and Cairns.',
      'Growing suburbs need more GPs, which supports demand for well-located clinics with room to add doctors. Skin cancer clinics are also common in Queensland and attract their own specialist buyers.',
      'We work with Queensland owners by phone and video, meet in person when needed, and present your practice to buyers across Australia under a confidentiality agreement.',
    ],
    transfer: {
      heading: 'Queensland payroll tax, records and lease rules',
      body: [
        'The Queensland Revenue Office has reviewed payroll tax on payments to contracted GPs, and Queensland has since introduced a payroll tax exemption for payments to GPs. How it applies depends on how your doctor agreements work, so get current advice from your accountant before going to market.',
        'Private practices in Queensland are mainly covered by the federal Privacy Act 1988 when handling patient records. The contract should cover how records pass to the buyer, how patients are told and how records are stored securely.',
        'Clinics in shopping centres and retail precincts may fall under the Retail Shop Leases Act 1994 (Qld), and assigning the lease usually needs the landlord’s consent. Check your term and options before going to market.',
      ],
    },
    faqs: [
      {
        q: 'How much is my Queensland GP practice worth?',
        a: 'Most Queensland GP practices and medical centres sell for about 3× to 6× normalised earnings. Doctor numbers and tenure, accreditation and the payroll tax position decide where you land. We start with a confidential appraisal.',
      },
      {
        q: 'Can you sell a skin cancer clinic in Queensland?',
        a: 'Yes. Buyers look at procedural billings by doctor, pathology arrangements, equipment and the doctors’ training. We present the clinic to doctors and groups who know the model.',
      },
      {
        q: 'Do interstate doctors buy practices in Queensland?',
        a: 'Yes. Many GPs move to South East Queensland for lifestyle reasons. We present your practice nationally so you reach them as well as local buyers.',
      },
      {
        q: 'Do you have an office in Queensland?',
        a: 'No. Our office is in Melbourne. We work with Queensland practice owners by phone and video, meet in person when a deal needs it, and reach buyers across Australia.',
      },
    ],
  },

  'western-australia': {
    keyword: 'sell a gp practice perth',
    keywords: ['sell medical practice perth', 'sell medical centre wa', 'gp practice for sale perth', 'medical practice broker perth'],
    title: 'Sell a GP or Medical Practice in Perth | Blackmont',
    description:
      'Selling a GP practice or medical centre in Perth or WA? What clinics sell for, doctor contracts, payroll tax, records and how a confidential sale works.',
    h1: 'Selling a Medical Practice in Perth and Western Australia',
    intro:
      'GP practices and medical centres in Western Australia generally sell for 3× to 6× normalised earnings, most often between $400,000 and $3 million, and take around 120 to 240 days to sell. In Perth, buyers focus on doctor numbers and how long the doctors will stay.',
    points: [
      'Buyers from WA and across Australia',
      'Confidential sale, doctors told on your timing',
      'Doctor agreements reviewed before market',
      'One senior advisor from start to settlement',
    ],
    imageAlt: 'Office buildings representing sell a GP or medical practice in Perth WA with Blackmont Advisory',
    marketHeading: 'The GP and medical practice market in Western Australia',
    market: [
      'Perth’s general practices are spread across the metro area, from the western suburbs to growth corridors around Joondalup, Rockingham and Mandurah, with regional clinics serving towns such as Bunbury, Geraldton and Kalgoorlie.',
      'Recruiting GPs is a challenge across much of WA, so a stable group of contracted doctors is worth a great deal to buyers. Corporate groups are active in Perth, and doctors already working in WA often want a practice of their own.',
      'We work with WA owners by phone and video and meet in person when the deal needs it. Your practice is shown to buyers across Australia, under a confidentiality agreement.',
    ],
    transfer: {
      heading: 'WA payroll tax, records and lease rules',
      body: [
        'RevenueWA administers payroll tax in Western Australia, and arrangements with contracted doctors are reviewed in every state. The position depends on how your doctor agreements work, so get current advice from your accountant before going to market.',
        'Private practices in WA are mainly covered by the federal Privacy Act 1988 when handling patient records. The contract should set out how records pass to the buyer, how patients are told and how records are kept secure.',
        'Clinics in shopping centres and retail strips may be covered by the Commercial Tenancy (Retail Shops) Agreements Act 1985 (WA), and assigning the lease usually needs the landlord’s consent. Raise it early so it does not delay settlement.',
      ],
    },
    faqs: [
      {
        q: 'How much is my Perth GP practice worth?',
        a: 'Most WA GP practices and medical centres sell for about 3× to 6× normalised earnings. Doctor numbers and tenure, accreditation and the lease have the biggest effect. We start with a confidential appraisal.',
      },
      {
        q: 'Does recruiting doctors affect the value of a WA practice?',
        a: 'Yes. Buyers know GPs are hard to recruit in much of WA, so long-serving doctors on signed agreements add real value. A practice that relies on one or two doctors carries more risk.',
      },
      {
        q: 'Will buyers ask about payroll tax?',
        a: 'Yes. It is a standard due diligence question for medical practices in every state. Confirm your position with your accountant before going to market.',
      },
      {
        q: 'Do you have an office in Perth?',
        a: 'No. Our office is in Melbourne. We work with WA practice owners by phone and video, meet in person when a deal needs it, and reach buyers across Australia.',
      },
    ],
  },
};
