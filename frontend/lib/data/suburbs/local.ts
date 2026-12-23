import type { Faq } from '@/components/landing/tabbed-page/faq-section';

/**
 * Extra local content for the suburb and region pages that already get search
 * demand (SEO-TODO Step 3B.4 / 3B.5). Rendered as a "local market" section on
 * both the selling and buying page, and the FAQs are appended to each page's own.
 *
 * Rules for this file:
 * - Facts stay qualitative (councils, precincts, anchors, transport); no
 *   population or price statistics that would need a source and go stale.
 * - `track` lines come from businesses Blackmont has taken to market, described
 *   by industry and area only. Never name a business or brand, or give a figure
 *   that would identify one.
 */
export type SuburbLocal = {
  /** One sentence that opens the section. */
  summary: string;
  /** Short facts panel. */
  facts: { label: string; value: string }[];
  /** The local business mix. `industry` links to that industry guide for the state. */
  industries: { name: string; note: string; industry?: string }[];
  /** Our work in or near this area. */
  track?: string[];
  sellFaqs: Faq[];
  buyFaqs: Faq[];
};

const VALUATION = { href: '/business-valuation', label: 'Get a business valuation' };
const HOW_WE_HELP_BUYERS = { href: '/buying-a-business', label: 'How we help buyers' };

export const SUBURB_LOCAL: Record<string, SuburbLocal> = {
  /* ── Melbourne ───────────────────────────────────────────────── */
  berwick: {
    summary:
      'Berwick is the established heart of the City of Casey: an old village centre surrounded by some of Melbourne’s fastest-growing estates.',
    facts: [
      { label: 'Council', value: 'City of Casey' },
      { label: 'Main business areas', value: 'High Street village, plus neighbourhood centres in the newer estates' },
      { label: 'Anchors', value: 'Casey Hospital, Federation University’s Berwick campus and several large schools' },
      { label: 'Access', value: 'Berwick station on the Pakenham line and the Monash Freeway' },
    ],
    industries: [
      { name: 'Health and allied health', note: 'Practices that draw on Casey Hospital and a large family population.', industry: 'allied-health-practice' },
      { name: 'Childcare and education', note: 'Steady demand from young families moving into Casey.', industry: 'childcare-centre' },
      { name: 'Cafés and restaurants', note: 'High Street village trade, busiest on weekends.', industry: 'cafe-or-restaurant' },
      { name: 'Trades and home services', note: 'Work across Berwick, Officer, Clyde North and the growth areas to the east.', industry: 'trades-business' },
    ],
    track: [
      'A takeaway food franchise in nearby Pakenham',
      'Hospitality businesses across Melbourne’s south-east and the Mornington Peninsula',
    ],
    sellFaqs: [
      {
        q: 'Who buys businesses in Berwick?',
        a: 'Mostly local families and operators from Melbourne’s south-east, plus buyers moving out to Casey for the space and schools. Health, childcare and trade businesses also attract operators who already run similar businesses nearby.',
      },
      {
        q: 'Will growth in Clyde North and Officer lift my sale price?',
        a: 'It helps, but buyers pay for earnings you have already made, not growth you expect. Show how many customers already come from the new estates, and the growth becomes part of the evidence.',
        link: VALUATION,
      },
    ],
    buyFaqs: [
      {
        q: 'Is Berwick a good place to buy a business?',
        a: 'For family-focused businesses it can be. Casey’s population keeps growing, and Berwick is its established centre. Check that the business already earns from that growth rather than relying on it to come.',
      },
      {
        q: 'How much do I need to buy a business in Berwick?',
        a: 'It depends on the business. Banks usually lend against only part of a business’s price, so most buyers need a sizeable deposit or other security. Talk to a lender before you make an offer.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  docklands: {
    summary:
      'Docklands is a waterfront business district on the CBD’s edge, where office workers, residents and event crowds each drive different trade.',
    facts: [
      { label: 'Council', value: 'City of Melbourne' },
      { label: 'Main business areas', value: 'Victoria Harbour, NewQuay, The District Docklands and the Collins Street end of the precinct' },
      { label: 'Anchors', value: 'Marvel Stadium and several large corporate head offices' },
      { label: 'Access', value: 'Next to Southern Cross station, inside the free tram zone' },
    ],
    industries: [
      { name: 'Restaurants and bars', note: 'Waterfront venues that rely on lunch trade, events and weekend visitors.', industry: 'cafe-or-restaurant' },
      { name: 'Weekday cafés', note: 'Coffee and lunch trade from the office towers, quieter on weekends.', industry: 'cafe-or-restaurant' },
      { name: 'Professional services', note: 'Firms that want to be close to corporate clients and the CBD.', industry: 'professional-services-firm' },
      { name: 'Fitness and personal services', note: 'Serving residents and office workers in the same towers.' },
    ],
    track: [
      'An established licensed restaurant and bar in Docklands',
      'Cafés and takeaways in Richmond, St Kilda and the inner city',
    ],
    sellFaqs: [
      {
        q: 'How do buyers judge a Docklands hospitality business?',
        a: 'On a full year of trading, split by weekday, weekend and event days. Show how much of your income depends on the stadium or on office workers, and how the business trades without them.',
      },
      {
        q: 'Does the lease matter more in Docklands?',
        a: 'Often, yes. Many sites sit in managed precincts with their own rules on hours, signage and fit-out. Buyers will want a lease with enough term and a landlord happy to transfer it.',
      },
    ],
    buyFaqs: [
      {
        q: 'What should I check before buying a café in Docklands?',
        a: 'Trading by day of the week, how many of the nearby offices are occupied, the rent compared with sales, and any precinct rules in the lease. We go through these with you before you commit.',
        link: HOW_WE_HELP_BUYERS,
      },
      {
        q: 'Do events at Marvel Stadium help a Docklands business?',
        a: 'For venues close to the stadium they can add a lot on event days. Value the business on its normal trade, and treat event income as a bonus unless the figures show it is reliable.',
      },
    ],
  },
  toorak: {
    summary:
      'Toorak is one of Melbourne’s most affluent suburbs, and home to our office. Its businesses serve a wealthy local clientele that expects quality and discretion.',
    facts: [
      { label: 'Council', value: 'City of Stonnington' },
      { label: 'Main business areas', value: 'Toorak Village on Toorak Road, and Malvern Road' },
      { label: 'Our office', value: '1/459 Toorak Road, Toorak' },
      { label: 'Access', value: 'Route 58 tram along Toorak Road and the Monash Freeway' },
    ],
    industries: [
      { name: 'Boutique retail', note: 'Fashion, homewares and gift stores serving a premium clientele.', industry: 'retail-business' },
      { name: 'Beauty and cosmetic clinics', note: 'Client books built on long, loyal relationships.', industry: 'hair-and-beauty-salon' },
      { name: 'Professional and wealth services', note: 'Advisory, accounting and wealth practices with high-value clients.', industry: 'professional-services-firm' },
      { name: 'Cafés and restaurants', note: 'Village cafés and dining with strong regular trade.', industry: 'cafe-or-restaurant' },
    ],
    track: [
      'Cafés in Malvern and Malvern East',
      'A café in Brighton East',
      'Takeaways in Richmond and St Kilda',
    ],
    sellFaqs: [
      {
        q: 'Can I meet you in person in Toorak?',
        a: 'Yes. Our office is at 1/459 Toorak Road, so a first meeting can be a short walk or drive away, in private.',
      },
      {
        q: 'How do I show buyers that my clients will stay?',
        a: 'Show how long your clients have been with you, how often they return, and who on your team looks after them. A planned handover period gives buyers more confidence than a promise.',
        link: VALUATION,
      },
    ],
    buyFaqs: [
      {
        q: 'Are Toorak businesses more expensive to buy?',
        a: 'Rents are usually higher, and sellers often ask for a premium for the address. Check that the business earns enough to carry that rent, and pay for the earnings, not the postcode.',
      },
      {
        q: 'Can you meet buyers in Toorak?',
        a: 'Yes. Our office is on Toorak Road, and we can meet you there to talk through your brief.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  oakleigh: {
    summary:
      'Oakleigh combines one of Melbourne’s best-known Greek food precincts with easy access to Chadstone, Monash University and the Clayton industrial area.',
    facts: [
      { label: 'Council', value: 'City of Monash' },
      { label: 'Main business areas', value: 'Eaton Mall and the Portman Street dining precinct, plus Atherton Road' },
      { label: 'Nearby', value: 'Chadstone shopping centre, Monash University Clayton and Monash Medical Centre' },
      { label: 'Access', value: 'Oakleigh station on the Pakenham and Cranbourne lines' },
    ],
    industries: [
      { name: 'Cafés, restaurants and bakeries', note: 'The Eaton Mall precinct draws diners from across Melbourne.', industry: 'cafe-or-restaurant' },
      { name: 'Manufacturing and wholesale', note: 'Light industry in Oakleigh South, Huntingdale and Clayton.', industry: 'manufacturing-business' },
      { name: 'Trades', note: 'Trade businesses serving the south-east suburbs.', industry: 'trades-business' },
      { name: 'Health and allied health', note: 'Practices close to the Monash medical and university precinct.', industry: 'allied-health-practice' },
    ],
    track: [
      'A licensed café in Malvern East',
      'A café near the university in Burwood',
      'A hair salon in Vermont South',
    ],
    sellFaqs: [
      {
        q: 'Who buys businesses in Oakleigh?',
        a: 'Owner-operators from Melbourne’s south-east, families from Oakleigh’s Greek community, and industrial operators looking to expand near Clayton. We approach all of them privately.',
      },
      {
        q: 'Does being in the Eaton Mall precinct add value?',
        a: 'A good position in a busy precinct supports trade, but buyers pay for what it earns. Show your trading figures and a lease long enough to keep that position.',
        link: VALUATION,
      },
    ],
    buyFaqs: [
      {
        q: 'Is Oakleigh a good place to buy a hospitality business?',
        a: 'It has a loyal dining crowd and visitors from across Melbourne. Check trading on weekdays and weekends, the rent, and how much the business depends on the current owner in the kitchen.',
      },
      {
        q: 'Can you help me buy an industrial business near Oakleigh?',
        a: 'Yes. We look at customer contracts, equipment, the site lease and key staff, and negotiate on your behalf.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  balwyn: {
    summary:
      'Balwyn is a quiet, family-focused suburb with strong demand for education, health and everyday services, and a large Chinese-Australian community.',
    facts: [
      { label: 'Council', value: 'City of Boroondara' },
      { label: 'Main business area', value: 'The Whitehorse Road shopping strip' },
      { label: 'Anchors', value: 'Balwyn High School and other well-regarded local schools' },
      { label: 'Access', value: 'Route 109 tram along Whitehorse Road and the Eastern Freeway' },
    ],
    industries: [
      { name: 'Tutoring and education', note: 'Families invest heavily in education, which supports coaching centres.' },
      { name: 'Health and allied health', note: 'Dental, physio and other practices with long-term local patients.', industry: 'allied-health-practice' },
      { name: 'Cafés and restaurants', note: 'Strip and neighbourhood dining with steady local trade.', industry: 'cafe-or-restaurant' },
      { name: 'Hair and beauty', note: 'Salons with loyal, repeat clients.', industry: 'hair-and-beauty-salon' },
    ],
    track: [
      'A café with more than 100 seats in Melbourne’s inner east',
      'A café near the university in Burwood',
      'A hair salon in Vermont South and an Indian restaurant in Ringwood',
    ],
    sellFaqs: [
      {
        q: 'Can you reach Chinese-speaking buyers for my Balwyn business?',
        a: 'Many buyers in the eastern suburbs come from the Chinese-Australian community. We include them in a confidential campaign alongside other local and investor buyers.',
      },
      {
        q: 'How do buyers value a tutoring or coaching centre?',
        a: 'On enrolments, how many students return each term, and whether the tutors will stay. Show at least two years of enrolment figures along with your accounts.',
        link: VALUATION,
      },
    ],
    buyFaqs: [
      {
        q: 'Is Balwyn a good area to buy a family-focused business?',
        a: 'It can be. Families spend steadily on education, health and local services. Check how much of the business’s goodwill rests with the current owner before you commit.',
      },
      {
        q: 'Can you help me buy a health practice in Balwyn?',
        a: 'Yes. We help you assess the patient base, which practitioners are staying, and the lease, and negotiate the deal. Registration steps are confirmed with your own advisers.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  kew: {
    summary:
      'Kew is an established inner-east suburb known for its private schools, professional residents and busy shopping strips.',
    facts: [
      { label: 'Council', value: 'City of Boroondara' },
      { label: 'Main business areas', value: 'Kew Junction on High Street, and Cotham Road' },
      { label: 'Anchors', value: 'Xavier College, Trinity Grammar, MLC and other private schools' },
      { label: 'Access', value: 'Trams through Kew Junction and the Eastern Freeway' },
    ],
    industries: [
      { name: 'Childcare and early learning', note: 'Strong demand from professional families.', industry: 'childcare-centre' },
      { name: 'Professional services', note: 'Accounting, legal and advisory practices serving local clients.', industry: 'professional-services-firm' },
      { name: 'Health and allied health', note: 'Practices with long-standing patient bases.', industry: 'allied-health-practice' },
      { name: 'Cafés', note: 'School-run and strip trade around Kew Junction.', industry: 'cafe-or-restaurant' },
    ],
    track: [
      'A café with more than 100 seats in Melbourne’s inner east',
      'A café on Glenferrie Road, Malvern',
      'A café near the university in Burwood',
    ],
    sellFaqs: [
      {
        q: 'How do I sell a professional practice in Kew?',
        a: 'Buyers will look at how long clients have stayed, how much work comes from you personally, and how fees are billed. Plan a handover period and introduce key clients before settlement.',
        link: { href: '/selling-a/professional-services-firm/victoria', label: 'Selling a professional services firm in Victoria' },
      },
      {
        q: 'Do school holidays affect my Kew business’s value?',
        a: 'For businesses that rely on school families, yes. Show trading across a full year so buyers can see the holiday dips and how the business recovers.',
      },
    ],
    buyFaqs: [
      {
        q: 'What should I check before buying a café in Kew?',
        a: 'Trading by day and season, including school holidays, the rent compared with sales, and the lease term. We review the figures with you before you make an offer.',
        link: HOW_WE_HELP_BUYERS,
      },
      {
        q: 'Are businesses in Kew sold off-market?',
        a: 'Many are. Owners in established suburbs often prefer a quiet sale. We approach suitable owners directly as well as reviewing listed businesses.',
      },
    ],
  },
  frankston: {
    summary:
      'Frankston is the gateway to the Mornington Peninsula: a regional-scale city centre with a hospital, university campus and large industrial areas nearby.',
    facts: [
      { label: 'Council', value: 'Frankston City Council' },
      { label: 'Main business areas', value: 'Frankston city centre and Bayside Shopping Centre' },
      { label: 'Industrial areas', value: 'Carrum Downs and Seaford' },
      { label: 'Anchors', value: 'Frankston Hospital, Monash University’s Peninsula campus and Chisholm TAFE' },
    ],
    industries: [
      { name: 'Trades and construction', note: 'Many trade businesses work out of Carrum Downs and Seaford.', industry: 'trades-business' },
      { name: 'Health and allied health', note: 'Practices around the hospital and a growing older population.', industry: 'allied-health-practice' },
      { name: 'Cafés and takeaways', note: 'Foreshore and city centre trade, busier in summer.', industry: 'cafe-or-restaurant' },
      { name: 'Manufacturing and wholesale', note: 'Light industry with easy access to Peninsula Link.', industry: 'manufacturing-business' },
    ],
    track: [
      'A restaurant in Mount Eliza',
      'A fish and chip shop in Langwarrin',
      'A food franchise in Pakenham',
    ],
    sellFaqs: [
      {
        q: 'Can you sell a trade business based in Carrum Downs or Seaford?',
        a: 'Yes. Buyers look at your customer list, contracts, equipment and staff, and how much of the work depends on you. We prepare those before going to market.',
        link: { href: '/selling-a/trades-business/victoria', label: 'Selling a trades business in Victoria' },
      },
      {
        q: 'Have you sold businesses near Frankston?',
        a: 'Yes. We have taken hospitality businesses in Mount Eliza and Langwarrin to market, and have a separate page for the Mornington Peninsula.',
        link: { href: '/business-brokers/mornington-peninsula', label: 'Business brokers Mornington Peninsula' },
      },
    ],
    buyFaqs: [
      {
        q: 'Is Frankston a good place to buy a business?',
        a: 'It has a large catchment, a major hospital and steady industrial demand. Check how much the business relies on summer trade, and whether the lease and staff will stay with you.',
      },
      {
        q: 'Can you help me buy a business on the Mornington Peninsula?',
        a: 'Yes. We act for buyers across Frankston and the Peninsula, on and off market.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },

  /* ── Perth ───────────────────────────────────────────────────── */
  fremantle: {
    summary:
      'Fremantle is Perth’s port city, with a heritage centre full of hospitality and tourism, and a marine and logistics economy around the harbour.',
    facts: [
      { label: 'Council', value: 'City of Fremantle' },
      { label: 'Main business areas', value: 'South Terrace (the Cappuccino Strip), the Fremantle Markets precinct and High Street' },
      { label: 'Anchors', value: 'Fremantle Port, the University of Notre Dame and Fremantle Hospital' },
      { label: 'Nearby industry', value: 'O’Connor, Bibra Lake and the Henderson marine precinct' },
    ],
    industries: [
      { name: 'Cafés, bars and restaurants', note: 'Heritage-precinct venues that serve locals, students and visitors.', industry: 'cafe-or-restaurant' },
      { name: 'Marine and port services', note: 'Businesses that serve the harbour, shipping and the Henderson marine precinct.' },
      { name: 'Transport and logistics', note: 'Freight, storage and haulage linked to the port.', industry: 'transport-logistics-business' },
      { name: 'Retail and tourism', note: 'Shops and experiences that trade on visitor numbers.', industry: 'retail-business' },
    ],
    sellFaqs: [
      {
        q: 'Do I need a lawyer to sell my business in Fremantle?',
        a: 'Yes. A lawyer prepares or reviews the sale contract and handles settlement. We work alongside your lawyer and accountant, handling the valuation, buyers and negotiation, so the contract reflects the deal you agreed.',
      },
      {
        q: 'Can you reach buyers outside Perth for a Fremantle business?',
        a: 'Yes. Buyers from the east coast regularly look at WA businesses, and a confidential national campaign reaches them without telling the local market.',
        link: { href: '/business-brokers/perth', label: 'Business brokers Perth' },
      },
    ],
    buyFaqs: [
      {
        q: 'What should I check before buying a Fremantle hospitality business?',
        a: 'Trading across the year, including how much depends on cruise ships, events and tourists; the heritage building and lease conditions; and the liquor licence transfer.',
      },
      {
        q: 'Do I need a lawyer to buy a business in Fremantle?',
        a: 'Yes. Your lawyer reviews the contract and lease. We help you find the business, check the figures and negotiate the price before the contract stage.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },

  /* ── Sydney and NSW regions ─────────────────────────────────── */
  newcastle: {
    summary:
      'Newcastle is the capital of the Hunter: a port city with a major hospital and university, and the Hunter Valley’s wine and tourism country an hour away.',
    facts: [
      { label: 'Council', value: 'City of Newcastle' },
      { label: 'Main business areas', value: 'The CBD and Honeysuckle, Darby Street and Beaumont Street, Hamilton' },
      { label: 'Anchors', value: 'Port of Newcastle, John Hunter Hospital and the University of Newcastle' },
      { label: 'Access', value: 'The M1 to Sydney and Newcastle Airport at Williamtown' },
    ],
    industries: [
      { name: 'Engineering and mining services', note: 'Contractors and suppliers to the port, energy and mining sectors.', industry: 'manufacturing-business' },
      { name: 'Trades and construction', note: 'Steady demand from population growth across the Hunter.', industry: 'trades-business' },
      { name: 'Hunter Valley tourism and wine', note: 'Cellar doors, accommodation and hospitality around Pokolbin.', industry: 'cafe-or-restaurant' },
      { name: 'Health and allied health', note: 'Practices close to the John Hunter precinct and across the suburbs.', industry: 'allied-health-practice' },
    ],
    sellFaqs: [
      {
        q: 'Can you sell a Hunter Valley tourism business?',
        a: 'Yes. Buyers will look at a full year of trading, the condition of any property and equipment, and the licences that come with the business. We prepare those before going to market.',
        link: { href: '/business-brokers/newcastle', label: 'Business brokers Newcastle and the Hunter' },
      },
      {
        q: 'Do Sydney buyers look at Newcastle businesses?',
        a: 'Yes. Newcastle attracts Sydney buyers looking for lower prices and a lifestyle change. A confidential campaign that reaches them adds competition to your sale.',
      },
    ],
    buyFaqs: [
      {
        q: 'Can you help me buy a business in the Hunter Valley?',
        a: 'Yes. We search listed and off-market businesses across Newcastle, Lake Macquarie and the Hunter Valley, check the figures and negotiate for you.',
        link: HOW_WE_HELP_BUYERS,
      },
      {
        q: 'What should I check before buying a mining services business?',
        a: 'How much of the income comes from a few large clients, how long their contracts run, and whether the work depends on commodity prices. Ask for revenue by client for at least three years.',
      },
    ],
  },
  'central-coast': {
    summary:
      'The Central Coast is a large coastal region between Sydney and Newcastle, with a mix of lifestyle, health, trade and light industrial businesses.',
    facts: [
      { label: 'Council', value: 'Central Coast Council' },
      { label: 'Main business areas', value: 'Gosford, Erina, Tuggerah and Terrigal' },
      { label: 'Industrial areas', value: 'Somersby, West Gosford and Berkeley Vale' },
      { label: 'Access', value: 'The M1 and the Central Coast rail line to Sydney and Newcastle' },
    ],
    industries: [
      { name: 'Trades and construction', note: 'Plumbing, electrical and building trades serving a large population.', industry: 'trades-business' },
      { name: 'Health and allied health', note: 'Practices around Gosford and Wyong hospitals and across the suburbs.', industry: 'allied-health-practice' },
      { name: 'Childcare', note: 'Demand from families moving up from Sydney.', industry: 'childcare-centre' },
      { name: 'Cafés and hospitality', note: 'Beachside trade in Terrigal and The Entrance, busier in summer.', industry: 'cafe-or-restaurant' },
      { name: 'Light manufacturing', note: 'Food and industrial businesses in Somersby and Berkeley Vale.', industry: 'manufacturing-business' },
    ],
    sellFaqs: [
      {
        q: 'Can I get an appraisal of my Central Coast business?',
        a: 'Yes. An appraisal of what your business is worth and who would buy it is the first step in any sale, and useful even if you are not ready yet.',
        link: VALUATION,
      },
      {
        q: 'Can you sell an industrial business in Somersby or West Gosford?',
        a: 'Yes. Buyers will look at customer contracts, equipment, the site lease and key staff. These businesses are often bought by larger operators from Sydney or Newcastle.',
      },
    ],
    buyFaqs: [
      {
        q: 'Are there off-market businesses for sale on the Central Coast?',
        a: 'Yes. Many owners prefer to sell quietly. Alongside listed businesses, we approach owners directly about businesses that match your brief.',
        link: HOW_WE_HELP_BUYERS,
      },
      {
        q: 'Can I run a Central Coast business and still commute to Sydney?',
        a: 'Some buyers do, with a manager in place. If you plan to, look for a business that already runs without the owner on site every day, and check the manager will stay.',
      },
    ],
  },
  'sutherland-shire': {
    summary:
      'The Sutherland Shire is a self-contained region in Sydney’s south, with strong trade businesses, beachside hospitality and loyal local customers.',
    facts: [
      { label: 'Council', value: 'Sutherland Shire Council' },
      { label: 'Main business areas', value: 'Miranda, Cronulla, Caringbah and Sutherland' },
      { label: 'Industrial areas', value: 'Taren Point, Caringbah and Kirrawee' },
      { label: 'Access', value: 'The T4 line to the city, and close to Sydney Airport' },
    ],
    industries: [
      { name: 'Trades and construction', note: 'One of Sydney’s strongest areas for trade businesses.', industry: 'trades-business' },
      { name: 'Manufacturing and wholesale', note: 'Light industry in Taren Point and Caringbah.', industry: 'manufacturing-business' },
      { name: 'Cafés and hospitality', note: 'Cronulla beach trade and shopping-centre dining in Miranda.', industry: 'cafe-or-restaurant' },
      { name: 'Health and allied health', note: 'Practices around Sutherland Hospital and the town centres.', industry: 'allied-health-practice' },
    ],
    sellFaqs: [
      {
        q: 'Who buys businesses in the Sutherland Shire?',
        a: 'Very often locals. Shire buyers like to live and work in the area, and trade businesses also attract operators from across southern Sydney. We reach both confidentially.',
      },
      {
        q: 'How do I sell a trade business without losing customers?',
        a: 'Keep the sale confidential until it is agreed, and plan a handover in which you introduce the buyer to key customers. Buyers pay more when they can see the work will continue.',
        link: { href: '/selling-a/trades-business/new-south-wales', label: 'Selling a trades business in NSW' },
      },
    ],
    buyFaqs: [
      {
        q: 'Is the Sutherland Shire a good place to buy a trade business?',
        a: 'Demand for trades is strong. Check how much work comes from repeat customers or builders rather than the owner’s personal network, and which staff and licences will stay.',
      },
      {
        q: 'What should I check before buying a Cronulla hospitality business?',
        a: 'Trading in winter as well as summer, the rent compared with sales, the lease term, and the liquor licence if there is one.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  'northern-beaches': {
    summary:
      'The Northern Beaches is a lifestyle region with no train line and a loyal local population, which keeps much of its spending close to home.',
    facts: [
      { label: 'Council', value: 'Northern Beaches Council' },
      { label: 'Main business areas', value: 'Manly, Dee Why, Brookvale and Mona Vale' },
      { label: 'Anchors', value: 'Warringah Mall in Brookvale and Northern Beaches Hospital in Frenchs Forest' },
      { label: 'Access', value: 'B-Line buses, the Manly ferry and roads; there is no train line' },
    ],
    industries: [
      { name: 'Trades and construction', note: 'Builders and trades work out of Brookvale and Mona Vale.', industry: 'trades-business' },
      { name: 'Cafés and hospitality', note: 'Beachside venues with strong local and weekend trade.', industry: 'cafe-or-restaurant' },
      { name: 'Health and wellness', note: 'Allied health, fitness and wellness businesses.', industry: 'allied-health-practice' },
      { name: 'Lifestyle retail', note: 'Surf, outdoor and specialty retailers.', industry: 'retail-business' },
    ],
    sellFaqs: [
      {
        q: 'Does the lack of a train line affect my business’s value?',
        a: 'It can help. Customers tend to shop and use services locally, which supports repeat trade. Show buyers how much of your income comes from regular local customers.',
      },
      {
        q: 'Who buys lifestyle businesses on the Northern Beaches?',
        a: 'Often locals, and buyers from elsewhere in Sydney who want to work where they live. We include both in a confidential campaign.',
      },
    ],
    buyFaqs: [
      {
        q: 'What should I check before buying a Brookvale trade business?',
        a: 'Customer and builder relationships, equipment condition, staff and licences, and the industrial lease. We go through these with you before you commit.',
        link: HOW_WE_HELP_BUYERS,
      },
      {
        q: 'Are Northern Beaches businesses priced higher?',
        a: 'Sellers sometimes ask a premium for the lifestyle. Pay for verified earnings, and check that the rent and wages leave enough profit for you.',
      },
    ],
  },
  wollongong: {
    summary:
      'Wollongong is the centre of the Illawarra, with an industrial base around Port Kembla and growing health, education and services sectors.',
    facts: [
      { label: 'Council', value: 'Wollongong City Council' },
      { label: 'Main business areas', value: 'The CBD and Crown Street Mall, and Fairy Meadow' },
      { label: 'Anchors', value: 'University of Wollongong, Wollongong Hospital, and the Port Kembla port and steelworks' },
      { label: 'Access', value: 'The M1 and the South Coast rail line to Sydney' },
    ],
    industries: [
      { name: 'Engineering and manufacturing', note: 'Fabrication and maintenance businesses tied to Port Kembla.', industry: 'manufacturing-business' },
      { name: 'Trades', note: 'Demand from housing growth to the south and west.', industry: 'trades-business' },
      { name: 'Health and allied health', note: 'Practices serving the region’s hospitals and suburbs.', industry: 'allied-health-practice' },
      { name: 'Cafés and hospitality', note: 'CBD, university and beachfront trade.', industry: 'cafe-or-restaurant' },
    ],
    sellFaqs: [
      {
        q: 'What are the steps to sell my business in Wollongong?',
        a: 'Get an appraisal, tidy up three years of financials, plan the handover of customers and staff, then go to market confidentially. We run each step with you through to settlement.',
        link: { href: '/business-brokers/wollongong', label: 'Business brokers Wollongong' },
      },
      {
        q: 'Do businesses that rely on Port Kembla sell well?',
        a: 'They can, but buyers will look at how much income comes from a few large industrial clients and how long those contracts run. A wider spread of customers supports a better price.',
      },
    ],
    buyFaqs: [
      {
        q: 'Can I buy a Wollongong business from Sydney?',
        a: 'Yes. Many Sydney buyers look at the Illawarra for lower prices. We help you assess the business, check the figures and negotiate, wherever you are based.',
        link: HOW_WE_HELP_BUYERS,
      },
      {
        q: 'What should I check before buying near the university?',
        a: 'How trading changes in semester breaks, and how much of the income comes from students. Look at monthly figures for at least two years.',
      },
    ],
  },
  'western-sydney': {
    summary:
      'Western Sydney is a large, fast-growing region with its own CBD in Parramatta, major logistics hubs and a new international airport at Badgerys Creek.',
    facts: [
      { label: 'Main centres', value: 'Parramatta, Penrith, Blacktown and Liverpool' },
      { label: 'Industrial areas', value: 'Wetherill Park, Smithfield, Eastern Creek and Erskine Park' },
      { label: 'Anchors', value: 'The Westmead health precinct, Western Sydney University and Western Sydney International Airport' },
      { label: 'Access', value: 'The M4 and M7 motorways and Parramatta Light Rail' },
    ],
    industries: [
      { name: 'Transport and logistics', note: 'Freight and warehousing along the M4 and M7.', industry: 'transport-logistics-business' },
      { name: 'Manufacturing', note: 'Industrial businesses in Wetherill Park, Smithfield and nearby.', industry: 'manufacturing-business' },
      { name: 'Trades and construction', note: 'Housing and infrastructure growth across the region.', industry: 'trades-business' },
      { name: 'Childcare', note: 'Demand from young families in the growth areas.', industry: 'childcare-centre' },
      { name: 'Restaurants and food', note: 'Shopping-centre and strip dining serving diverse communities.', industry: 'cafe-or-restaurant' },
    ],
    track: ['A restaurant in a major shopping centre near Penrith'],
    sellFaqs: [
      {
        q: 'Will the new airport increase what my business is worth?',
        a: 'It may help businesses that serve freight, construction or the areas around it. Buyers still pay for current earnings, so show any work the airport and its surroundings already bring you.',
      },
      {
        q: 'Can you sell a business in a Penrith or Parramatta shopping centre?',
        a: 'Yes. We have taken a restaurant in a major centre near Penrith to market. Buyers and lenders will focus on the lease term, rent and the landlord’s consent, so we sort those out early.',
        link: { href: '/business-brokers/western-sydney', label: 'Business brokers Western Sydney' },
      },
    ],
    buyFaqs: [
      {
        q: 'What should I check before buying a logistics business in Western Sydney?',
        a: 'Customer contracts and how many customers make up most of the revenue, the fleet’s age and finance, driver retention, and the depot lease.',
        link: HOW_WE_HELP_BUYERS,
      },
      {
        q: 'Is Penrith a good place to buy a business?',
        a: 'Penrith is a fast-growing regional centre with a large catchment. As anywhere, check the figures, the lease and how much depends on the owner before you commit.',
      },
    ],
  },
  penrith: {
    summary:
      'Penrith is the regional centre of Sydney’s far west, where the city meets the Nepean River and the Blue Mountains.',
    facts: [
      { label: 'Council', value: 'Penrith City Council' },
      { label: 'Main business areas', value: 'The Penrith city centre and St Marys, plus industrial areas at Erskine Park, Orchard Hills and Emu Plains' },
      { label: 'Anchors', value: 'Nepean Hospital, Western Sydney University’s Kingswood campus and the Penrith Lakes precinct' },
      { label: 'Access', value: 'The M4, the T1 Western line and the new metro line from St Marys to Western Sydney International Airport' },
    ],
    industries: [
      { name: 'Health and allied health', note: 'Clinics and practices serving the Nepean health precinct and a large local catchment.', industry: 'allied-health-practice' },
      { name: 'Childcare', note: 'Demand from young families in Glenmore Park, Jordan Springs and the newer estates.', industry: 'childcare-centre' },
      { name: 'Trades and construction', note: 'Housing and infrastructure work across the far west.', industry: 'trades-business' },
      { name: 'Cafés and restaurants', note: 'Shopping-centre, high-street and riverside dining.', industry: 'cafe-or-restaurant' },
      { name: 'Transport and logistics', note: 'Freight and warehousing around Erskine Park and the M4.', industry: 'transport-logistics-business' },
    ],
    track: ['A restaurant in a major shopping centre near Penrith'],
    sellFaqs: [
      {
        q: 'Is now a good time to sell a business in Penrith?',
        a: 'Buyer interest in Sydney’s west is strong, helped by the airport and transport projects. The best time to sell is still when your earnings are steady and your records are ready, so start with a valuation.',
        link: VALUATION,
      },
      {
        q: 'Who buys businesses in Penrith?',
        a: 'Local operators expanding, buyers from elsewhere in Sydney looking for better value, and larger groups in health, childcare and trades. We include all of them in one confidential process.',
      },
    ],
    buyFaqs: [
      {
        q: 'Is the new airport a reason to buy in Penrith?',
        a: 'It may bring more customers to some businesses over time, but that is not guaranteed for any one business. Base your offer on current, verified earnings and treat growth as a bonus.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },

  /* ── Brisbane and QLD regions ─────────────────────────────── */
  'gold-coast': {
    summary:
      'The Gold Coast is Australia’s best-known tourism city, but much of its economy is construction, health, education and services for a fast-growing population.',
    facts: [
      { label: 'Council', value: 'City of Gold Coast' },
      { label: 'Main business areas', value: 'Southport, Surfers Paradise, Broadbeach and Robina' },
      { label: 'Industrial areas', value: 'Molendinar, Burleigh and Yatala' },
      { label: 'Anchors', value: 'Gold Coast University Hospital, Griffith and Bond universities, and Gold Coast Airport' },
    ],
    industries: [
      { name: 'Tourism and hospitality', note: 'Venues and experiences that trade on visitors and events.', industry: 'cafe-or-restaurant' },
      { name: 'Construction and trades', note: 'Steady demand from new housing and apartments.', industry: 'trades-business' },
      { name: 'Health and allied health', note: 'Practices near the hospital precinct and across the suburbs.', industry: 'allied-health-practice' },
      { name: 'Hair, beauty and wellness', note: 'Salons and clinics with loyal local clients.', industry: 'hair-and-beauty-salon' },
    ],
    track: ['Queensland sales in NDIS, short-stay accommodation and building services'],
    sellFaqs: [
      {
        q: 'Do interstate buyers look at Gold Coast businesses?',
        a: 'Yes, very often. Buyers relocating from Sydney and Melbourne are a large part of the Gold Coast market. A confidential national campaign reaches them.',
        link: { href: '/business-brokers/gold-coast', label: 'Business brokers Gold Coast' },
      },
      {
        q: 'Is a trade business easier to sell than a tourism business on the Gold Coast?',
        a: 'Often, yes, because its income is steadier through the year. Tourism businesses sell well too, but buyers will want at least two years of monthly figures to see the seasons.',
      },
    ],
    buyFaqs: [
      {
        q: 'What should I check before buying a Gold Coast tourism business?',
        a: 'Trading across the year and in quieter years, reliance on events or overseas visitors, the lease and any operating permits.',
      },
      {
        q: 'Can you act for me if I am moving to the Gold Coast?',
        a: 'Yes. Many of our buyers are relocating. We search, assess and negotiate for you before you move.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
};
