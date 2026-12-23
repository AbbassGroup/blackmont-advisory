import type { StaticImageData } from 'next/image';
import type { Faq } from '@/components/landing/tabbed-page/faq-section';

/**
 * Location pages under /business-brokers/<slug>. Each entry carries its own
 * copy, areas and FAQs so the pages are genuinely different, not one template
 * with the city name swapped.
 *
 * Track-record lines come from businesses Blackmont has taken to market,
 * described by industry and area only: never name a business, a brand or a
 * figure that would identify one.
 *
 * `image` is optional: leave it out to use the default banner photo, or import
 * a city photo here when one is ready.
 */
export type BrokerLocation = {
  slug: string;
  city: string;
  state: string;
  stateAbbr: string;
  /** Matches a key in STATE_OUTLINES (no outline renders if there isn't one). */
  outline: string;
  /**
   * Regional pages only: the capital city page this region sits under. The hub
   * lists regional pages as links under that city instead of as cards.
   */
  parent?: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** One line for the hub card. */
  summary: string;
  marketHeading: string;
  market: string[];
  highlights: string[];
  /** Industry page slugs (see industry-benchmarks.ts) most relevant to this market. */
  industries: string[];
  areaGroups: { name: string; areas: string[] }[];
  faqs: Faq[];
  /** A real office in this city (only Melbourne today). */
  office?: { name: string; address: string; phone: string; mapsUrl: string };
  /** Show the client reviews section (kept to one page so it is not repeated site-wide). */
  showReviews?: boolean;
  image?: { src: StaticImageData; alt: string };
};

const HOW_WE_HELP_BUYERS = { href: '/buying-a-business', label: 'How we help buyers' };
const HOW_WE_SELL = { href: '/selling-a-business', label: 'How we sell a business' };

export const BROKER_LOCATIONS: BrokerLocation[] = [
  /* ── Capital cities ─────────────────────────────────────────── */
  {
    slug: 'melbourne',
    city: 'Melbourne',
    state: 'Victoria',
    stateAbbr: 'VIC',
    outline: 'Victoria',
    title: 'Business Brokers Melbourne | Blackmont Advisory',
    description:
      'Melbourne business brokers based in Toorak. Blackmont Advisory sells businesses confidentially and acts for buyers across Melbourne and Victoria.',
    h1: 'Business Brokers Melbourne',
    intro:
      'A Melbourne business broker and business sale advisor based in Toorak. We sell businesses confidentially, help owners plan their exit, and act for buyers across the city and regional Victoria.',
    summary: 'Our home market, with an office in Toorak.',
    office: {
      name: 'TOK Corporate Centre',
      address: '1/459 Toorak Road, Toorak VIC 3142',
      phone: '(03) 9103 1317',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1%2F459+Toorak+Road%2C+Toorak+VIC+3142',
    },
    showReviews: true,
    marketHeading: 'Melbourne business brokers who run the whole process',
    market: [
      'Melbourne has one of the deepest pools of business buyers in Australia, from first-time owners to private equity groups and family offices. How a business is presented, and to whom, matters as much as the price.',
      'Melbourne is also where most of our work has been. We have taken more than 25 Melbourne businesses to market: cafés, restaurants and takeaways from Richmond and St Kilda to Ringwood, Werribee and Lilydale, hair and beauty salons in the eastern suburbs, a food manufacturer with a 25-year track record in the north-west, an NDIS provider, a multi-site fitness business, and building, facility and fleet services businesses with recurring contracts.',
      'Asking prices have run from under $50,000 for an owner-operated takeaway to more than $2 million for a contract-backed services business. The buyers for each end of that range are different people, and we prepare every sale around the ones most likely to pay for that business.',
    ],
    highlights: [
      'Office at 459 Toorak Road, Toorak',
      'Licensed Victorian business agent, BLA 092153L',
      'More than 25 Melbourne businesses taken to market, from local cafés to multi-million-dollar services firms',
      'Recent acquisitions for Melbourne buyers in trade services, fencing and transport',
      'Private investors, family offices and private equity in our network',
    ],
    industries: ['cafe-or-restaurant', 'hair-and-beauty-salon', 'manufacturing-business', 'trades-business', 'retail-business', 'transport-logistics-business'],
    areaGroups: [
      { name: 'CBD and inner city', areas: ['Melbourne CBD', 'Collins Street', 'Southbank', 'Docklands', 'South Melbourne', 'Port Melbourne'] },
      { name: 'Inner south and east', areas: ['Richmond', 'South Yarra', 'Toorak', 'St Kilda', 'Brighton', 'Hawthorn', 'Kew', 'Camberwell', 'Malvern', 'Balwyn'] },
      { name: 'North and west', areas: ['Fitzroy', 'Brunswick', 'Preston', 'Eltham', 'Essendon', 'Footscray', 'Werribee', 'Tullamarine'] },
      { name: 'East and south-east', areas: ['Box Hill', 'Blackburn', 'Doncaster', 'Doncaster East', 'Glen Waverley', 'Mount Waverley', 'Oakleigh', 'Ringwood', 'Bentleigh East', 'Dandenong', 'Moorabbin', 'Frankston', 'Cranbourne', 'Berwick'] },
    ],
    faqs: [
      {
        q: 'Where is your Melbourne office?',
        a: 'Our office is at 1/459 Toorak Road, Toorak, Victoria. We meet clients across Melbourne.',
      },
      {
        q: 'Are business brokers in Victoria licensed?',
        a: 'Yes. Business agents in Victoria must be licensed. Ask any broker for their licence number before you engage them. Ours is BLA 092153L.',
      },
      {
        q: 'What kinds of Melbourne businesses have you sold?',
        a: 'Hospitality is the biggest share: cafés, restaurants, takeaways and food franchises across the inner city and the suburbs. We have also marketed hair and beauty salons, retail, food manufacturing, NDIS, fitness, trade supply, and building and facility services businesses.',
      },
      {
        q: 'Can I sell my Melbourne business to private equity?',
        a: 'If your business has consistent earnings and a team that can run it without you, private equity and family offices may be interested. We can include them in a confidential process alongside private buyers.',
        link: HOW_WE_SELL,
      },
      {
        q: 'Do you cover regional Victoria?',
        a: 'Yes. We have pages for Geelong, Ballarat, Bendigo and the Mornington Peninsula, and act for owners and buyers anywhere in regional Victoria.',
      },
    ],
  },
  {
    slug: 'sydney',
    city: 'Sydney',
    state: 'New South Wales',
    stateAbbr: 'NSW',
    outline: 'New South Wales',
    title: 'Business Brokers Sydney | Blackmont Advisory',
    description:
      'Sydney business brokers for owners and buyers across NSW. Blackmont Advisory runs confidential, senior-led business sales and acquisitions.',
    h1: 'Business Brokers Sydney',
    intro:
      'Business brokers and business sale advisors for owners and buyers in Sydney and across New South Wales who want a senior-led, confidential process and access to buyers nationally.',
    summary: 'Senior-led sales and acquisitions across NSW.',
    marketHeading: 'Sydney business brokers with a national reach',
    market: [
      'Sydney is Australia’s largest business market. That means more buyers, but also more businesses competing for their attention. A well-prepared, confidential sale stands out.',
      'Our Sydney work has ranged from a self-service laundromat sold as a passive investment, to a restaurant inside a major Western Sydney shopping centre, to a consulting firm with more than 20 years of trading and over $500,000 in annual earnings. Each one went to a different kind of buyer: an investor, an owner-operator and an industry acquirer.',
      'We bring the same senior-led process we use in Melbourne, plus buyers from across the country, not just from the local market.',
    ],
    highlights: [
      'Recent acquisition: an allied health business in Sydney, bought for a first-time owner',
      'Sydney sales across hospitality, passive-income services and professional services',
      'One senior advisor from first call to settlement',
      'Buyers from Sydney, Melbourne and nationally, every one screened and under NDA',
    ],
    industries: ['professional-services-firm', 'cafe-or-restaurant', 'allied-health-practice', 'retail-business', 'ecommerce-business'],
    areaGroups: [
      { name: 'CBD and inner city', areas: ['Sydney CBD', 'North Sydney', 'Surry Hills', 'Pyrmont', 'Alexandria'] },
      { name: 'Greater Sydney', areas: ['Parramatta', 'Inner West', 'Eastern Suburbs', 'Northern Beaches', 'Sutherland Shire', 'Western Sydney', 'Penrith'] },
      { name: 'Regional NSW', areas: ['Newcastle', 'Central Coast', 'Wollongong'] },
    ],
    faqs: [
      {
        q: 'Do you have an office in Sydney?',
        a: 'Our office is in Melbourne. We work with Sydney clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Why use a Melbourne-based broker to sell a Sydney business?',
        a: 'Many buyers search nationally, so reach matters more than postcode. You get a senior advisor on your sale from start to finish, and buyers from across Australia.',
      },
      {
        q: 'Have you completed deals in Sydney?',
        a: 'Yes. Recent work includes an allied health business in Sydney, acquired for a first-time business owner, and Sydney sales in hospitality, services and consulting.',
        link: { href: '/buying-a-business#recent-acquisitions', label: 'See recent acquisitions' },
      },
      {
        q: 'Can a passive-income business like a laundromat be sold to investors?',
        a: 'Yes. Businesses that run with little owner time, such as laundromats or managed services, appeal to investors as well as owner-operators. The sale is pitched on reliable, documented cash flow rather than on the owner’s own work.',
      },
    ],
  },
  {
    slug: 'brisbane',
    city: 'Brisbane',
    state: 'Queensland',
    stateAbbr: 'QLD',
    outline: 'Queensland',
    title: 'Business Brokers Brisbane | Blackmont Advisory',
    description:
      'Brisbane and Queensland business brokers. Blackmont Advisory sells businesses confidentially and acts for buyers across QLD, with access to interstate buyers.',
    h1: 'Business Brokers Brisbane',
    intro:
      'Business brokers and business sale advisors for owners and buyers in Brisbane and across Queensland, including businesses that attract buyers and investors from interstate.',
    summary: 'Confidential sales and buyer advocacy across QLD.',
    marketHeading: 'Queensland business brokers with interstate buyers',
    market: [
      'Queensland businesses often attract buyers from Sydney and Melbourne, including owners relocating and investors looking for growth markets.',
      'Our Queensland work shows it. We have marketed a fully managed NDIS provider, a short-stay accommodation business run without the owner on site, and a building services business doing legally required inspection and maintenance for commercial and strata properties. Each one drew interest from interstate as well as local buyers, because the income did not depend on the owner living in Brisbane.',
      'Brisbane’s business market runs from professional services firms in the CBD to hospitality in Fortitude Valley and South Brisbane, and trade and industrial businesses across the wider city. Each attracts a different kind of buyer, so we prepare every sale around the buyers most likely to pay for that business.',
    ],
    highlights: [
      'Brisbane sales in NDIS, short-stay accommodation and compliance-driven building services',
      'Buyers from Queensland and interstate',
      'One senior advisor from first call to settlement',
      'Independent advice for buyers acquiring in QLD',
    ],
    industries: ['trades-business', 'allied-health-practice', 'cafe-or-restaurant', 'childcare-centre', 'professional-services-firm'],
    areaGroups: [
      { name: 'CBD and inner city', areas: ['Brisbane CBD', 'Fortitude Valley', 'South Brisbane', 'Newstead', 'West End'] },
      { name: 'Greater Brisbane', areas: ['Chermside', 'Ipswich', 'Logan'] },
      { name: 'South-east and regional QLD', areas: ['Gold Coast', 'Sunshine Coast', 'Toowoomba', 'Whitsundays'] },
    ],
    faqs: [
      {
        q: 'Do you have an office in Queensland?',
        a: 'Our office is in Melbourne. We work with Queensland clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Do Queensland businesses attract interstate buyers?',
        a: 'Often, yes. Owners relocating from Sydney and Melbourne, and investors looking for growth, regularly look at Queensland businesses. A national buyer reach helps.',
      },
      {
        q: 'Can a business with recurring compliance work sell for more?',
        a: 'Usually, yes. Work that clients are legally required to buy every year, such as fire safety or building inspections, is recurring and hard to lose. Buyers pay more for earnings they can rely on.',
        link: { href: '/business-valuation', label: 'How businesses are valued' },
      },
      {
        q: 'Can you help me buy a business in Brisbane?',
        a: 'Yes. We act for buyers, finding, valuing and negotiating the right business for them, on and off market.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  {
    slug: 'perth',
    city: 'Perth',
    state: 'Western Australia',
    stateAbbr: 'WA',
    outline: 'Western Australia',
    title: 'Business Brokers Perth | Blackmont Advisory',
    description:
      'Perth business brokers and business sale advisors. Blackmont Advisory runs confidential, senior-led business sales and acquisitions across Western Australia.',
    h1: 'Business Brokers Perth',
    intro:
      'For owners and buyers in Perth and across Western Australia who want a confidential, senior-led process and access to buyers nationally.',
    summary: 'Senior-led sales with a national buyer reach.',
    marketHeading: 'Perth business sale and acquisition advisors who look beyond WA',
    market: [
      'A business in Perth can have a smaller local pool of buyers than one on the east coast. Reaching serious buyers nationally, without exposing the sale, can make a real difference to the price.',
      'That matters most for businesses that can be run from anywhere or by a manager, such as franchised fitness studios, online businesses and services firms. For those, a buyer in Melbourne or Brisbane is just as likely as one in Perth.',
      'We run Western Australian sales and acquisitions with the same senior-led, confidential process we use everywhere.',
    ],
    highlights: [
      'Business sale advisors for WA owners, with buyers from WA and the east coast',
      'Acquisition advice for buyers looking at Perth businesses',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['trades-business', 'allied-health-practice', 'transport-logistics-business', 'cafe-or-restaurant', 'professional-services-firm'],
    areaGroups: [
      { name: 'CBD and inner city', areas: ['Perth CBD', 'West Perth', 'Northbridge', 'Subiaco', 'East Perth'] },
      { name: 'Greater Perth', areas: ['Osborne Park', 'Fremantle', 'Joondalup', 'Midland'] },
      { name: 'Surrounds', areas: ['Rockingham', 'Mandurah'] },
    ],
    faqs: [
      {
        q: 'Do you have an office in Perth?',
        a: 'Our office is in Melbourne. We work with Western Australian clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'What does a business sale advisor do in Perth?',
        a: 'A business sale advisor values your business, prepares it for market, finds and screens buyers, and negotiates the deal through to settlement. We do all of that for Perth owners, with buyers from WA and the east coast.',
        link: HOW_WE_SELL,
      },
      {
        q: 'Why reach buyers outside WA?',
        a: 'More serious buyers means more competition for your business. East coast buyers and investors regularly consider Western Australian businesses.',
      },
      {
        q: 'Do you act as an acquisition advisor for buyers in Perth?',
        a: 'Yes. We act for buyers, finding, valuing and negotiating the right business for them, on and off market.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  {
    slug: 'adelaide',
    city: 'Adelaide',
    state: 'South Australia',
    stateAbbr: 'SA',
    outline: 'South Australia',
    title: 'Business Brokers Adelaide | Blackmont Advisory',
    description:
      'Adelaide business brokers for owners and buyers across South Australia. Confidential, senior-led business sales with buyers from SA and interstate.',
    h1: 'Business Brokers Adelaide',
    intro:
      'For owners and buyers in Adelaide and across South Australia who want a confidential sale and buyers from beyond the local market.',
    summary: 'Confidential sales with buyers from SA and interstate.',
    marketHeading: 'Adelaide business brokers with an east coast buyer reach',
    market: [
      'Adelaide is a smaller market than Melbourne or Sydney, and good businesses there are often sold quietly, to someone the owner already knows. That can work, but it rarely tests what the business is really worth.',
      'Our South Australian work has included an established Vietnamese restaurant in Adelaide and an NDIS provider with participants in South Australia, Victoria and Queensland. Both drew enquiries from interstate, which is the point: buyers from the east coast regularly look at Adelaide businesses, because prices can be lower for the same earnings.',
      'South Australia’s economy is broad, from food and wine to defence, health and construction. We take each sale to the buyers who know that industry, under NDA, with one senior advisor from start to finish.',
    ],
    highlights: [
      'South Australian sales in hospitality and NDIS',
      'Buyers from Adelaide, Melbourne, Sydney and nationally',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['cafe-or-restaurant', 'manufacturing-business', 'trades-business', 'allied-health-practice', 'childcare-centre'],
    areaGroups: [
      { name: 'Adelaide', areas: ['Adelaide CBD', 'North Adelaide', 'Norwood', 'Unley', 'Glenelg', 'Port Adelaide'] },
      { name: 'Greater Adelaide', areas: ['Salisbury', 'Elizabeth', 'Marion', 'Mawson Lakes', 'Adelaide Hills'] },
      { name: 'Regional SA', areas: ['Barossa Valley', 'McLaren Vale', 'Mount Gambier', 'Port Lincoln', 'Whyalla'] },
    ],
    faqs: [
      {
        q: 'Do you have an office in Adelaide?',
        a: 'Our office is in Melbourne. We work with South Australian clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Do interstate buyers look at Adelaide businesses?',
        a: 'Yes. Buyers from Melbourne and Sydney often find that an Adelaide business with the same earnings costs less than one at home. Reaching them can add competition to your sale.',
      },
      {
        q: 'Can you sell a food or wine business in South Australia?',
        a: 'Yes. Food, hospitality and wine-region businesses are valued on their earnings like any other, but buyers will also look closely at supply contracts, licences and seasonality. We prepare those in advance.',
        link: { href: '/selling-a/cafe-or-restaurant', label: 'Selling a café or restaurant' },
      },
      {
        q: 'Can you help me buy a business in Adelaide?',
        a: 'Yes. We act for buyers, finding, valuing and negotiating the right business for them, on and off market.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  {
    slug: 'hobart',
    city: 'Hobart',
    state: 'Tasmania',
    stateAbbr: 'TAS',
    outline: 'Tasmania',
    title: 'Business Brokers Hobart & Tasmania | Blackmont Advisory',
    description:
      'Hobart and Tasmania business brokers. Confidential business sales with buyers from Tasmania and the mainland, run by one senior advisor.',
    h1: 'Business Brokers Hobart',
    intro:
      'For owners and buyers in Hobart and across Tasmania, including the many buyers from the mainland who want to own a Tasmanian business.',
    summary: 'Tasmanian sales with buyers from the mainland.',
    marketHeading: 'Hobart business brokers who bring mainland buyers',
    market: [
      'Tasmania has a small local pool of buyers, but a large one on the mainland. Plenty of people in Melbourne and Sydney would like to move to Hobart and buy a business when they do, and the right sale reaches them.',
      'We have taken an established takeaway food business in central Hobart to market, one that had traded for well over a decade in one of the city’s busiest visitor areas. Businesses like that are judged on their trading pattern across the year, so we show buyers the full seasonal picture, not just the summer peak.',
      'Tourism, hospitality, food production and services make up much of the Tasmanian market. We take each sale to the buyers most likely to pay for it, under NDA, with one senior advisor from start to finish.',
    ],
    highlights: [
      'Hobart hospitality experience in a visitor-driven market',
      'Buyers from Tasmania and the mainland',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['cafe-or-restaurant', 'retail-business', 'trades-business', 'manufacturing-business'],
    areaGroups: [
      { name: 'Hobart', areas: ['Hobart CBD', 'Battery Point', 'Sandy Bay', 'North Hobart', 'Glenorchy', 'Kingston'] },
      { name: 'Southern Tasmania', areas: ['Huon Valley', 'Richmond', 'Sorell', 'New Norfolk'] },
      { name: 'Northern Tasmania', areas: ['Launceston', 'Devonport', 'Burnie'] },
    ],
    faqs: [
      {
        q: 'Do you have an office in Tasmania?',
        a: 'Our office is in Melbourne. We work with Tasmanian clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Do mainland buyers buy Tasmanian businesses?',
        a: 'Yes, and often. Many buyers who want to move to Tasmania look for a business to buy first. A confidential national campaign reaches them without telling your staff or customers.',
      },
      {
        q: 'How do buyers value a seasonal tourism business in Hobart?',
        a: 'On earnings across a full year, not the best months. Show monthly figures for at least two years so buyers can see the quiet season and how the business handles it.',
        link: { href: '/business-valuation', label: 'How businesses are valued' },
      },
      {
        q: 'Do you cover Launceston and the north?',
        a: 'Yes. We act for owners and buyers anywhere in Tasmania.',
      },
    ],
  },
  {
    slug: 'canberra',
    city: 'Canberra',
    state: 'Australian Capital Territory',
    stateAbbr: 'ACT',
    outline: 'Australian Capital Territory',
    title: 'Business Brokers Canberra | Blackmont Advisory',
    description:
      'Canberra business brokers for owners and buyers in the ACT. Confidential sales of professional services, consulting and other businesses, with buyers nationally.',
    h1: 'Business Brokers Canberra',
    intro:
      'For owners and buyers in Canberra and the ACT, with a particular focus on professional services and consulting firms.',
    summary: 'Professional services and consulting sales in the ACT.',
    marketHeading: 'Canberra business brokers for services firms',
    market: [
      'Canberra’s private sector is built around professional services: consulting, IT, engineering and advisory firms, many of them working for government. Those firms are valued on their contracts, their people and how much of the work depends on the founder.',
      'We have taken a consulting business with more than 20 years of trading and over $500,000 in annual earnings to market, and we know what buyers of these firms look at: the length and spread of client contracts, staff retention, and whether relationships will transfer to a new owner.',
      'Buyers for a Canberra services firm are often national: larger consultancies, listed services groups and private investors. We reach them confidentially, under NDA, with one senior advisor from start to finish.',
    ],
    highlights: [
      'Experience selling an established consulting firm with $500,000+ annual earnings',
      'National buyers, including larger consultancies and investors',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['professional-services-firm', 'trades-business', 'allied-health-practice', 'childcare-centre', 'cafe-or-restaurant'],
    areaGroups: [
      { name: 'Central Canberra', areas: ['Canberra City', 'Braddon', 'Barton', 'Kingston', 'Fyshwick'] },
      { name: 'Town centres', areas: ['Belconnen', 'Woden', 'Tuggeranong', 'Gungahlin', 'Mitchell'] },
      { name: 'Surrounds', areas: ['Queanbeyan', 'Yass', 'Goulburn'] },
    ],
    faqs: [
      {
        q: 'Do you have an office in Canberra?',
        a: 'Our office is in Melbourne. We work with ACT clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'How are government contracts treated when a consulting firm is sold?',
        a: 'Buyers look at how long each contract runs, whether it can be assigned or novated to a new owner, and how much of the work is won by the founder personally. Check the change-of-control terms in your contracts before you go to market.',
      },
      {
        q: 'What is a consulting firm worth?',
        a: 'Most are valued as a multiple of normalised earnings. The multiple rises with recurring contracts, a spread of clients and a team that can deliver without the founder.',
        link: { href: '/selling-a/professional-services-firm', label: 'Selling a professional services firm' },
      },
      {
        q: 'Do you cover Queanbeyan and the region?',
        a: 'Yes. We act for owners and buyers across the ACT and the surrounding NSW region.',
      },
    ],
  },

  /* ── Regional Victoria ──────────────────────────────────────── */
  {
    slug: 'geelong',
    city: 'Geelong',
    state: 'Victoria',
    stateAbbr: 'VIC',
    outline: 'Victoria',
    parent: 'melbourne',
    title: 'Business Brokers Geelong | Blackmont Advisory',
    description:
      'Geelong business brokers for owners and buyers in Geelong, the Bellarine and the Surf Coast. Confidential sales run from our Melbourne office.',
    h1: 'Business Brokers Geelong',
    intro:
      'For owners and buyers in Geelong, the Bellarine Peninsula and the Surf Coast, with buyers from Melbourne as well as the local market.',
    summary: 'Geelong, the Bellarine and the Surf Coast.',
    marketHeading: 'Geelong business brokers with Melbourne buyers',
    market: [
      'Geelong has changed from a manufacturing town into a services, health and education centre, with national agencies, a university and a fast-growing population. Businesses serving that population, from trades and health to childcare and hospitality, are in demand.',
      'Many buyers for a Geelong business live in Melbourne, or are moving out of it. A sale that reaches them, confidentially, adds competition that a local-only campaign misses.',
      'We run Geelong sales from our Toorak office with the same senior-led process we use across Melbourne, and meet in person when a deal needs it.',
    ],
    highlights: [
      'Licensed Victorian business agent, BLA 092153L',
      'Buyers from Geelong and greater Melbourne',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['trades-business', 'allied-health-practice', 'childcare-centre', 'cafe-or-restaurant', 'manufacturing-business'],
    areaGroups: [
      { name: 'Geelong', areas: ['Geelong CBD', 'Geelong West', 'Newtown', 'Belmont', 'Corio', 'Waurn Ponds'] },
      { name: 'Bellarine and Surf Coast', areas: ['Ocean Grove', 'Drysdale', 'Queenscliff', 'Torquay', 'Anglesea'] },
      { name: 'Growth areas', areas: ['Armstrong Creek', 'Lara', 'Leopold'] },
    ],
    faqs: [
      {
        q: 'Do you meet clients in Geelong?',
        a: 'Yes. Our office is in Toorak, Melbourne, and we meet Geelong clients in person when a deal needs it, as well as by phone and video.',
      },
      {
        q: 'Will Melbourne buyers look at a Geelong business?',
        a: 'Often. Geelong is a popular move for Melbourne families, and many buy a business when they do. Reaching them confidentially can add competition to your sale.',
      },
      {
        q: 'Can you sell a Surf Coast or Bellarine tourism business?',
        a: 'Yes. Buyers will want to see trading across a full year, including the quiet months, so we prepare monthly figures before going to market.',
      },
    ],
  },
  {
    slug: 'ballarat',
    city: 'Ballarat',
    state: 'Victoria',
    stateAbbr: 'VIC',
    outline: 'Victoria',
    parent: 'melbourne',
    title: 'Business Brokers Ballarat & Western Victoria | Blackmont',
    description:
      'Business brokers for Ballarat and Western Victoria. Confidential sales of trade, transport, agricultural services and other regional businesses.',
    h1: 'Business Brokers Ballarat',
    intro:
      'For owners and buyers in Ballarat and across Western Victoria, from the Goldfields to the Wimmera.',
    summary: 'Ballarat, the Goldfields and the Wimmera.',
    marketHeading: 'Ballarat and Western Victoria business brokers',
    market: [
      'Regional Victorian businesses are often the backbone of their towns: trades, transport, agricultural services and retail that have served the same customers for decades. Selling one well means finding a buyer who will keep it going.',
      'We have taken Western Victorian businesses to market, including a floor coverings trade business in Ballarat with long-standing builder relationships, and a contract-backed transport business in the Wimmera with around $800,000 of vehicles and equipment included. Both depended on relationships and assets more than on the owner’s face, which is what buyers pay for.',
      'Buyers for regional businesses come from the region itself, from Melbourne, and from operators in the same industry looking to expand. We reach all three, confidentially.',
    ],
    highlights: [
      'Western Victorian sales in trades and transport',
      'Licensed Victorian business agent, BLA 092153L',
      'Buyers from the region, Melbourne and industry acquirers',
      'One senior advisor from first call to settlement',
    ],
    industries: ['trades-business', 'transport-logistics-business', 'retail-business', 'manufacturing-business', 'allied-health-practice'],
    areaGroups: [
      { name: 'Ballarat', areas: ['Ballarat CBD', 'Wendouree', 'Sebastopol', 'Delacombe', 'Alfredton'] },
      { name: 'Goldfields', areas: ['Daylesford', 'Creswick', 'Maryborough', 'Ararat'] },
      { name: 'Wimmera and the west', areas: ['Horsham', 'Stawell', 'Hamilton', 'Warrnambool'] },
    ],
    faqs: [
      {
        q: 'Do you cover Horsham and the Wimmera?',
        a: 'Yes. We have sold in the Wimmera and act for owners and buyers anywhere in Western Victoria.',
      },
      {
        q: 'How are vehicles and equipment valued in a business sale?',
        a: 'Usually either included in the price, with the business valued on its earnings, or sold separately at an agreed valuation. Which works better depends on how much the assets are worth relative to the profit.',
        link: { href: '/business-valuation', label: 'How businesses are valued' },
      },
      {
        q: 'Who buys regional trade and transport businesses?',
        a: 'Often a competitor or a business in the same industry looking to grow, as well as local buyers and people moving from Melbourne. We include all of them in a confidential process.',
      },
    ],
  },
  {
    slug: 'bendigo',
    city: 'Bendigo',
    state: 'Victoria',
    stateAbbr: 'VIC',
    outline: 'Victoria',
    parent: 'melbourne',
    title: 'Business Brokers Bendigo | Blackmont Advisory',
    description:
      'Bendigo business brokers for owners and buyers in Bendigo and Central Victoria. Confidential, senior-led sales with buyers from the region and Melbourne.',
    h1: 'Business Brokers Bendigo',
    intro:
      'For owners and buyers in Bendigo and across Central and Northern Victoria, from Castlemaine to Echuca.',
    summary: 'Bendigo and Central Victoria.',
    marketHeading: 'Bendigo business brokers for Central Victoria',
    market: [
      'Bendigo is one of Victoria’s largest regional cities, with strong health, education and finance employers and a steady flow of people moving from Melbourne. That supports demand for local trades, health, childcare and hospitality businesses.',
      'Central Victorian businesses tend to be owner-run and long-established. The owner’s relationships are often the business, so a good sale plans how those relationships will pass to the buyer before it goes to market.',
      'We take Bendigo businesses to buyers in the region, in Melbourne and in the same industry, confidentially and with one senior advisor from start to finish.',
    ],
    highlights: [
      'Licensed Victorian business agent, BLA 092153L',
      'Regional Victorian sale experience in trades and transport',
      'Buyers from Central Victoria and Melbourne',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['trades-business', 'allied-health-practice', 'childcare-centre', 'cafe-or-restaurant', 'retail-business'],
    areaGroups: [
      { name: 'Bendigo', areas: ['Bendigo CBD', 'Kangaroo Flat', 'Strathfieldsaye', 'Eaglehawk', 'Epsom'] },
      { name: 'Central Victoria', areas: ['Castlemaine', 'Kyneton', 'Heathcote', 'Maldon'] },
      { name: 'North', areas: ['Echuca', 'Swan Hill', 'Shepparton'] },
    ],
    faqs: [
      {
        q: 'Do you meet clients in Bendigo?',
        a: 'Our office is in Toorak, Melbourne. We work with Bendigo clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'How do I sell a business that depends on my relationships?',
        a: 'Plan the handover early. Agree a transition period, introduce the buyer to key customers and suppliers, and consider part of the price being paid after settlement if the buyer needs comfort.',
        link: HOW_WE_SELL,
      },
      {
        q: 'Can you help me buy a business in Bendigo?',
        a: 'Yes. We act for buyers, finding, valuing and negotiating the right business for them, on and off market.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  {
    slug: 'mornington-peninsula',
    city: 'Mornington Peninsula',
    state: 'Victoria',
    stateAbbr: 'VIC',
    outline: 'Victoria',
    parent: 'melbourne',
    title: 'Business Brokers Mornington Peninsula | Blackmont Advisory',
    description:
      'Mornington Peninsula business brokers. Confidential sales of hospitality, tourism, trade and other businesses from Mount Eliza to Sorrento.',
    h1: 'Business Brokers Mornington Peninsula',
    intro:
      'For owners and buyers across the Mornington Peninsula and Frankston, from Mount Eliza and Mornington to Rosebud and Sorrento.',
    summary: 'Hospitality, tourism and trades from Frankston to Sorrento.',
    marketHeading: 'Mornington Peninsula business brokers',
    market: [
      'The Peninsula combines a year-round local population with a big summer visitor season. Cafés, restaurants, takeaways and tourism businesses do well, but buyers will look hard at how they trade in winter.',
      'We have taken Peninsula hospitality businesses to market in Mount Eliza and Langwarrin, and many more across Melbourne’s south-east. We show buyers twelve months of trading, explain the seasonal pattern, and make sure the lease is secure for long enough to support the price.',
      'Trades, health and services businesses also do well here, serving a growing and ageing population. Buyers come from the Peninsula itself and from Melbourne, and we reach both confidentially.',
    ],
    highlights: [
      'Peninsula hospitality sales, including Mount Eliza and Langwarrin',
      'Licensed Victorian business agent, BLA 092153L',
      'Buyers from the Peninsula and greater Melbourne',
      'One senior advisor from first call to settlement',
    ],
    industries: ['cafe-or-restaurant', 'trades-business', 'hair-and-beauty-salon', 'allied-health-practice', 'retail-business'],
    areaGroups: [
      { name: 'Frankston and surrounds', areas: ['Frankston', 'Langwarrin', 'Carrum Downs', 'Seaford'] },
      { name: 'Port Phillip Bay side', areas: ['Mount Eliza', 'Mornington', 'Mount Martha', 'Dromana', 'Rosebud', 'Rye', 'Sorrento'] },
      { name: 'Hinterland and Western Port', areas: ['Red Hill', 'Main Ridge', 'Hastings', 'Somerville'] },
    ],
    faqs: [
      {
        q: 'Have you sold businesses on the Mornington Peninsula?',
        a: 'Yes. We have taken hospitality businesses in Mount Eliza and Langwarrin to market, and act for owners and buyers across the Peninsula.',
      },
      {
        q: 'How do buyers value a seasonal Peninsula business?',
        a: 'On a full year of earnings, not the summer peak. Show monthly figures for at least two years and explain what happens in the quieter months.',
        link: { href: '/selling-a/cafe-or-restaurant/victoria', label: 'Selling a café or restaurant in Victoria' },
      },
      {
        q: 'How long should my lease be before I sell?',
        a: 'Buyers and their lenders usually want enough lease term, including options, to cover the time it takes to earn back the price. Talk to your landlord about this before you go to market.',
      },
    ],
  },

  /* ── Regional NSW ───────────────────────────────────────────── */
  {
    slug: 'central-coast',
    city: 'Central Coast',
    state: 'New South Wales',
    stateAbbr: 'NSW',
    outline: 'New South Wales',
    parent: 'sydney',
    title: 'Business Brokers Central Coast NSW | Blackmont Advisory',
    description:
      'Central Coast business brokers and business advisors. Confidential sales and appraisals for owners from Gosford to The Entrance, with buyers from Sydney.',
    h1: 'Business Brokers Central Coast',
    intro:
      'For owners and buyers on the NSW Central Coast, from Gosford and Erina to Wyong, Tuggerah and The Entrance.',
    summary: 'Gosford, Erina, Wyong and The Entrance.',
    marketHeading: 'Central Coast business brokers and sale advisors',
    market: [
      'The Central Coast sits between Sydney and Newcastle, and its business buyers come from both. Many are Sydney residents who have moved up the coast, or want to, and see buying a local business as the way to do it.',
      'Trades, health, childcare, hospitality and retail make up much of the Coast’s economy, serving a large and growing population. Owners who built those businesses over decades often want advice on timing and value before they decide to sell.',
      'We start with an appraisal of what your business is worth and who would buy it, then run a confidential sale with one senior advisor from start to finish.',
    ],
    highlights: [
      'Business appraisals and sale advice for Central Coast owners',
      'Buyers from the Coast, Sydney and Newcastle',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['trades-business', 'allied-health-practice', 'childcare-centre', 'cafe-or-restaurant', 'retail-business'],
    areaGroups: [
      { name: 'Gosford and the south', areas: ['Gosford', 'Erina', 'Terrigal', 'Woy Woy', 'Umina Beach', 'Kincumber'] },
      { name: 'Wyong and the north', areas: ['Wyong', 'Tuggerah', 'The Entrance', 'Toukley', 'Lake Haven', 'Warnervale'] },
    ],
    faqs: [
      {
        q: 'Do you do business appraisals on the Central Coast?',
        a: 'Yes. We start with an appraisal of what your business is worth and who would buy it. It is the first step in any sale, and useful even if you are not ready to sell yet.',
        link: { href: '/business-valuation', label: 'Try the valuation calculator' },
      },
      {
        q: 'Do Sydney buyers look at Central Coast businesses?',
        a: 'Yes, often. Many Sydney buyers want a lifestyle change without moving far. A confidential campaign that reaches them adds competition to your sale.',
      },
      {
        q: 'Do you have an office on the Central Coast?',
        a: 'Our office is in Melbourne. We work with Central Coast clients by phone and video, and meet in person when a deal needs it.',
      },
    ],
  },
  {
    slug: 'newcastle',
    city: 'Newcastle',
    state: 'New South Wales',
    stateAbbr: 'NSW',
    outline: 'New South Wales',
    parent: 'sydney',
    title: 'Business Brokers Newcastle & Hunter Valley | Blackmont',
    description:
      'Business brokers for Newcastle, Lake Macquarie and the Hunter Valley. Confidential business sales and appraisals, with buyers from the Hunter and Sydney.',
    h1: 'Business Brokers Newcastle and the Hunter',
    intro:
      'For owners and buyers in Newcastle, Lake Macquarie and the Hunter Valley, from Maitland and Cessnock to Port Stephens.',
    summary: 'Newcastle, Lake Macquarie and the Hunter Valley.',
    marketHeading: 'Newcastle and Hunter Valley business brokers',
    market: [
      'The Hunter has one of the most varied regional economies in Australia: the port, mining and energy services, health, education, and the wine and tourism businesses of the Hunter Valley. Each attracts a different buyer.',
      'Industrial and services businesses are often bought by larger operators in the same field. Hospitality and tourism businesses in the Valley attract lifestyle buyers from Sydney. A good sale reaches the right group without telling the whole region.',
      'We start with an appraisal of value and likely buyers, then run a confidential sale. Our work has reached up the coast as far as Port Macquarie.',
    ],
    highlights: [
      'Business appraisals for Newcastle and Hunter owners',
      'Buyers from the Hunter, Sydney and industry acquirers',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['trades-business', 'manufacturing-business', 'transport-logistics-business', 'cafe-or-restaurant', 'allied-health-practice'],
    areaGroups: [
      { name: 'Newcastle', areas: ['Newcastle CBD', 'Hamilton', 'Charlestown', 'Mayfield', 'Merewether', 'Wallsend'] },
      { name: 'Lake Macquarie and Port Stephens', areas: ['Warners Bay', 'Toronto', 'Belmont', 'Nelson Bay', 'Raymond Terrace'] },
      { name: 'Hunter Valley', areas: ['Maitland', 'Cessnock', 'Pokolbin', 'Singleton', 'Muswellbrook'] },
      { name: 'Further north', areas: ['Port Macquarie'] },
    ],
    faqs: [
      {
        q: 'Can you sell a Hunter Valley tourism or wine business?',
        a: 'Yes. Buyers will look at a full year of trading, the condition of any property and equipment, and the licences that come with the business. We prepare those before going to market.',
      },
      {
        q: 'Who buys mining and industrial services businesses in the Hunter?',
        a: 'Often larger operators in the same field, as well as private equity looking for regional platforms. Buyers will want to see contract terms and how much of the work depends on a few large clients.',
      },
      {
        q: 'Do you do business appraisals in Newcastle?',
        a: 'Yes. An appraisal of value and likely buyers is the first step in any sale, and useful even if you are not ready to sell yet.',
        link: { href: '/business-valuation', label: 'Try the valuation calculator' },
      },
    ],
  },
  {
    slug: 'wollongong',
    city: 'Wollongong',
    state: 'New South Wales',
    stateAbbr: 'NSW',
    outline: 'New South Wales',
    parent: 'sydney',
    title: 'Business Brokers Wollongong & Illawarra | Blackmont',
    description:
      'Wollongong and Illawarra business brokers. How to sell your business in Wollongong confidentially, with buyers from the region and Sydney.',
    h1: 'Business Brokers Wollongong',
    intro:
      'For owners and buyers in Wollongong and the Illawarra, from Thirroul to Shellharbour and Kiama.',
    summary: 'Wollongong, Shellharbour and the Illawarra.',
    marketHeading: 'How to sell your business in Wollongong',
    market: [
      'Wollongong has moved from heavy industry towards health, education and services, while keeping a strong base of trades, engineering and manufacturing around Port Kembla. Those businesses are often bought by others in the same industry.',
      'Selling well starts with knowing what the business is worth and who would buy it. Then it needs clean financials, a plan for the handover, and a confidential campaign that reaches buyers in the Illawarra and in Sydney, an hour up the road.',
      'We run every Wollongong sale with one senior advisor from first call to settlement, and every buyer under NDA.',
    ],
    highlights: [
      'A clear, step-by-step sale process for Illawarra owners',
      'Buyers from the Illawarra, Sydney and industry acquirers',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['trades-business', 'manufacturing-business', 'allied-health-practice', 'cafe-or-restaurant', 'childcare-centre'],
    areaGroups: [
      { name: 'Wollongong', areas: ['Wollongong CBD', 'Fairy Meadow', 'Corrimal', 'Unanderra', 'Port Kembla'] },
      { name: 'Northern suburbs', areas: ['Thirroul', 'Bulli', 'Woonona'] },
      { name: 'South', areas: ['Shellharbour', 'Albion Park', 'Kiama', 'Dapto'] },
    ],
    faqs: [
      {
        q: 'How do I sell my business in Wollongong?',
        a: 'Get an appraisal of value and likely buyers, tidy up two to three years of financials, plan how customers and staff will pass to a new owner, then go to market confidentially. We run every step with you.',
        link: HOW_WE_SELL,
      },
      {
        q: 'How long does it take to sell a business in the Illawarra?',
        a: 'Most sales take six to twelve months from preparation to settlement. Well-prepared businesses with clean records move faster.',
        link: { href: '/guides/how-long-does-it-take-to-sell-a-business', label: 'How long it takes to sell a business' },
      },
      {
        q: 'Do you have an office in Wollongong?',
        a: 'Our office is in Melbourne. We work with Illawarra clients by phone and video, and meet in person when a deal needs it.',
      },
    ],
  },
  {
    slug: 'western-sydney',
    city: 'Western Sydney',
    state: 'New South Wales',
    stateAbbr: 'NSW',
    outline: 'New South Wales',
    parent: 'sydney',
    title: 'Business Brokers Western Sydney & Penrith | Blackmont',
    description:
      'Business brokers for Western Sydney, Penrith and Parramatta. Confidential business sales and acquisitions across Sydney’s west.',
    h1: 'Business Brokers Western Sydney and Penrith',
    intro:
      'For owners and buyers across Western Sydney, from Parramatta and Blacktown to Penrith, Liverpool and Campbelltown.',
    summary: 'Penrith, Parramatta, Blacktown and Liverpool.',
    marketHeading: 'Western Sydney and Penrith business brokers',
    market: [
      'Western Sydney is one of the fastest-growing business regions in the country. Logistics, manufacturing, construction and trades cluster around the motorways and the new airport at Badgerys Creek, and a fast-growing population supports health, childcare, food and retail businesses.',
      'Our work in the west includes a popular restaurant inside one of the region’s busiest shopping centres near Penrith. Centre-based businesses like that are judged on the lease as much as the trading, so we make sure the terms will satisfy a buyer and their bank.',
      'Industrial and logistics businesses here are often bought by larger operators and investors. We reach them confidentially, with one senior advisor from start to finish.',
    ],
    highlights: [
      'Hospitality sale experience in a major Penrith-area shopping centre',
      'Buyers from Western Sydney, greater Sydney and industry acquirers',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['transport-logistics-business', 'trades-business', 'manufacturing-business', 'cafe-or-restaurant', 'childcare-centre'],
    areaGroups: [
      { name: 'Penrith and the far west', areas: ['Penrith', 'Glenmore Park', 'St Marys', 'Emu Plains'] },
      { name: 'Central west', areas: ['Parramatta', 'Blacktown', 'Rouse Hill', 'Castle Hill', 'Wetherill Park'] },
      { name: 'South-west', areas: ['Liverpool', 'Campbelltown', 'Camden', 'Narellan'] },
    ],
    faqs: [
      {
        q: 'Do you sell businesses in Penrith?',
        a: 'Yes. Our Western Sydney work includes a restaurant in a busy shopping centre near Penrith, and we act for owners and buyers across the region.',
      },
      {
        q: 'How does a shopping centre lease affect the sale price?',
        a: 'A lot. Buyers and lenders want enough remaining term, a rent the business can carry, and a landlord who will consent to the transfer. Sort out the lease before you go to market.',
      },
      {
        q: 'Who buys logistics and industrial businesses in Western Sydney?',
        a: 'Often larger operators in the same field and private investors. They will look at customer contracts, fleet and equipment, and how much the business depends on the owner.',
        link: { href: '/selling-a/transport-logistics-business/new-south-wales', label: 'Selling a transport business in NSW' },
      },
    ],
  },

  /* ── Regional Queensland ────────────────────────────────────── */
  {
    slug: 'gold-coast',
    city: 'Gold Coast',
    state: 'Queensland',
    stateAbbr: 'QLD',
    outline: 'Queensland',
    parent: 'brisbane',
    title: 'Business Brokers Gold Coast | Blackmont Advisory',
    description:
      'Gold Coast business brokers and sale advisors. Confidential business sales with buyers from the Coast, Brisbane and interstate.',
    h1: 'Business Brokers Gold Coast',
    intro:
      'For owners and buyers on the Gold Coast, from Coolangatta and Burleigh to Southport, Robina and Coomera.',
    summary: 'Southport, Robina, Burleigh and Coomera.',
    marketHeading: 'Gold Coast business brokers with interstate buyers',
    market: [
      'The Gold Coast is one of the most popular places in Australia for interstate buyers. People moving from Sydney and Melbourne often buy a business as part of the move, and investors are drawn by the population growth.',
      'Tourism and hospitality are the obvious sectors, but construction, trades, health and services businesses make up much of the Coast’s economy, and they are often easier to sell because their income does not swing with the seasons.',
      'We give Gold Coast owners straight advice on value and timing, then run a confidential sale that reaches local, Brisbane and interstate buyers.',
    ],
    highlights: [
      'Sale advice for Gold Coast owners, on value and timing',
      'Buyers from the Coast, Brisbane and interstate',
      'Queensland sale experience in managed and recurring-revenue businesses',
      'One senior advisor from first call to settlement',
    ],
    industries: ['cafe-or-restaurant', 'trades-business', 'hair-and-beauty-salon', 'allied-health-practice', 'retail-business'],
    areaGroups: [
      { name: 'Northern Gold Coast', areas: ['Coomera', 'Helensvale', 'Hope Island', 'Runaway Bay'] },
      { name: 'Central', areas: ['Southport', 'Surfers Paradise', 'Bundall', 'Broadbeach', 'Robina', 'Nerang'] },
      { name: 'Southern Gold Coast', areas: ['Burleigh Heads', 'Palm Beach', 'Currumbin', 'Coolangatta'] },
    ],
    faqs: [
      {
        q: 'Do interstate buyers buy Gold Coast businesses?',
        a: 'Yes, very often. Buyers relocating from Sydney and Melbourne are a big part of the Gold Coast market. A confidential national campaign reaches them.',
      },
      {
        q: 'Is a tourism business on the Gold Coast harder to sell?',
        a: 'It can be, if the income swings a lot with the seasons. Show at least two years of monthly figures so buyers can see the full pattern, and highlight any repeat or local trade.',
      },
      {
        q: 'Do you have an office on the Gold Coast?',
        a: 'Our office is in Melbourne. We work with Gold Coast clients by phone and video, and meet in person when a deal needs it.',
      },
    ],
  },
  {
    slug: 'sunshine-coast',
    city: 'Sunshine Coast',
    state: 'Queensland',
    stateAbbr: 'QLD',
    outline: 'Queensland',
    parent: 'brisbane',
    title: 'Business Brokers Sunshine Coast | Blackmont Advisory',
    description:
      'Sunshine Coast business brokers. Confidential sales for owners from Caloundra to Noosa, with buyers from the Coast, Brisbane and interstate.',
    h1: 'Business Brokers Sunshine Coast',
    intro:
      'For owners and buyers on the Sunshine Coast, from Caloundra and Maroochydore to Noosa and the hinterland.',
    summary: 'Caloundra, Maroochydore and Noosa.',
    marketHeading: 'Sunshine Coast business brokers',
    market: [
      'The Sunshine Coast is growing fast, with new suburbs, a major hospital and a new city centre at Maroochydore. That growth supports trades, construction, health, childcare and professional services businesses.',
      'Many buyers here are lifestyle buyers from Brisbane, Sydney and Melbourne. They are often well funded but new to the area, so a clear picture of the local customer base and the handover plan matters.',
      'We run Sunshine Coast sales confidentially, with buyers from the Coast and interstate, and one senior advisor from start to finish.',
    ],
    highlights: [
      'Buyers from the Coast, Brisbane and interstate',
      'Queensland sale experience in managed and recurring-revenue businesses',
      'One senior advisor from first call to settlement',
      'Confidential marketing, with every buyer under NDA',
    ],
    industries: ['trades-business', 'allied-health-practice', 'childcare-centre', 'cafe-or-restaurant', 'professional-services-firm'],
    areaGroups: [
      { name: 'Southern coast', areas: ['Caloundra', 'Kawana', 'Birtinya', 'Aura'] },
      { name: 'Central coast', areas: ['Maroochydore', 'Mooloolaba', 'Buderim', 'Sippy Downs', 'Nambour'] },
      { name: 'Noosa and the hinterland', areas: ['Noosa', 'Coolum', 'Eumundi', 'Maleny'] },
    ],
    faqs: [
      {
        q: 'Who buys businesses on the Sunshine Coast?',
        a: 'Local operators, and many buyers moving from Brisbane, Sydney and Melbourne. We include all of them in a confidential process.',
      },
      {
        q: 'Do you have an office on the Sunshine Coast?',
        a: 'Our office is in Melbourne. We work with Sunshine Coast clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Can you help me buy a business on the Sunshine Coast?',
        a: 'Yes. We act for buyers, finding, valuing and negotiating the right business for them, on and off market.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
  {
    // Search demand: "business broker(s) toowoomba" (positions 23–29 before this page).
    slug: 'toowoomba',
    city: 'Toowoomba',
    state: 'Queensland',
    stateAbbr: 'QLD',
    outline: 'Queensland',
    parent: 'brisbane',
    title: 'Business Brokers Toowoomba & Darling Downs | Blackmont',
    description:
      'Business brokers for Toowoomba and the Darling Downs. Confidential sales of agribusiness, transport, trade and service businesses.',
    h1: 'Business Brokers Toowoomba',
    intro:
      'For owners and buyers in Toowoomba and across the Darling Downs, from the city to Dalby, Warwick and the Lockyer Valley.',
    summary: 'Toowoomba, the Darling Downs and the Lockyer Valley.',
    marketHeading: 'Toowoomba business brokers for a regional economy',
    market: [
      'Toowoomba is the commercial centre of the Darling Downs, one of Australia’s richest farming regions. Much of its economy serves agriculture, directly or indirectly: machinery dealers and repairers, transport and freight, grain and food processing, engineering workshops and the trades and professional firms that support them.',
      'That gives Toowoomba businesses a different buyer pool from the coast. The likely buyers are often operators already in the region, larger agribusiness and transport groups, and families moving from Brisbane who want to own a business in a regional city. Freight links such as the Second Range Crossing, Wellcamp Airport and the InterLinkSQ logistics hub add interest from transport and distribution buyers.',
      'Buyers of rural-linked businesses look hard at the effect of seasons and commodity cycles on earnings. We show them several years of figures, explain the good and the lean years, and run the sale confidentially with one senior advisor.',
    ],
    highlights: [
      'Sale advice for agribusiness, transport and trade businesses',
      'Buyers from the Downs, Brisbane and interstate',
      'Valuations that account for seasonal and commodity cycles',
      'One senior advisor from first call to settlement',
    ],
    industries: ['transport-logistics-business', 'manufacturing-business', 'trades-business', 'allied-health-practice', 'childcare-centre'],
    areaGroups: [
      { name: 'Toowoomba', areas: ['Toowoomba CBD', 'Glenvale', 'Harristown', 'Wilsonton', 'Highfields'] },
      { name: 'Darling Downs', areas: ['Dalby', 'Oakey', 'Pittsworth', 'Warwick', 'Stanthorpe'] },
      { name: 'Lockyer Valley', areas: ['Gatton', 'Laidley'] },
    ],
    faqs: [
      {
        q: 'Do you have an office in Toowoomba?',
        a: 'Our office is in Melbourne. We work with Darling Downs clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'How do buyers value a business that depends on agriculture?',
        a: 'On earnings across several years, so a drought year or a bumper harvest does not set the price. Show at least three years of figures and explain any unusual year.',
        link: { href: '/business-valuation', label: 'How businesses are valued' },
      },
      {
        q: 'Who buys transport and machinery businesses in the Darling Downs?',
        a: 'Often other operators in the region, larger transport and agribusiness groups, and experienced buyers from Brisbane. They will check customer contracts, fleet or stock, and how much depends on the owner.',
        link: { href: '/selling-a/transport-logistics-business/queensland', label: 'Selling a transport business in Queensland' },
      },
      {
        q: 'Can you help me buy a business in Toowoomba?',
        a: 'Yes. We act for buyers, finding, valuing and negotiating the right business for them, on and off market.',
        link: HOW_WE_HELP_BUYERS,
      },
    ],
  },
];

/** FAQs every location page shares, after its own. */
export const SHARED_LOCATION_FAQS: Faq[] = [
  {
    q: 'How much do business brokers charge?',
    a: 'Most business brokers in Australia charge a success fee, usually a percentage of the sale price, and some also charge an upfront engagement or marketing fee. Our fees are agreed in writing before we start.',
    link: { href: '/business-brokers#fees', label: 'Business broker fees explained' },
  },
  {
    q: 'What is my business worth?',
    a: 'Most small and medium businesses are valued as a multiple of their normalised earnings. Our calculator gives you an indicative range in a few minutes.',
    link: { href: '/business-valuation', label: 'Try the valuation calculator' },
  },
  {
    q: 'How do private equity buyers value a business?',
    a: 'Private equity buyers start from EBITDA and an earnings multiple, then check the price against the debt the business can carry and the return they need when they sell it on.',
    link: {
      href: '/resources/how-private-equity-firms-value-a-business',
      label: 'How private equity firms value a business',
    },
  },
];

export function brokerLocationBySlug(slug: string) {
  return BROKER_LOCATIONS.find((location) => location.slug === slug);
}

/** Capital-city pages (the hub cards). */
export const BROKER_CITIES = BROKER_LOCATIONS.filter((l) => !l.parent);

/** Regional pages under one capital city. */
export const brokerRegionsOf = (citySlug: string) => BROKER_LOCATIONS.filter((l) => l.parent === citySlug);
