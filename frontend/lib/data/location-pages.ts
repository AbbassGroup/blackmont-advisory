import type { Faq } from '@/components/landing/tabbed-page/faq-section';
import { brokerLocationBySlug, type BrokerLocation } from '@/lib/data/broker-locations';

/**
 * City pages under /selling-a-business/<city> and /buying-a-business/<city>.
 *
 * City facts (name, state, suburbs, outline) come from BROKER_LOCATIONS so the
 * three families of location pages always agree. Everything a visitor reads is
 * written per city here, so no two pages are the same template with the name
 * swapped. Claims stay within what the business can stand behind: the Toorak
 * office, the licence, and deals listed in recent-acquisitions.
 */

export type Tip = { title: string; text: string };

export type LocationPageCopy = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  points: string[];
  overviewHeading: string;
  overview: string[];
  highlights: string[];
  tipsHeading: string;
  tipsIntro: string;
  tips: Tip[];
  faqs: Faq[];
  /** Describes the banner photo; leave out to treat it as decoration. */
  imageAlt?: string;
};

export type LocationPage = LocationPageCopy & { place: BrokerLocation };

const LICENCE = 'Licensed business agent, BLA 092153L';

/* ── Selling ─────────────────────────────────────────────────── */

const SELL: LocationPageCopy[] = [
  {
    slug: 'melbourne',
    title: 'Sell My Business Melbourne | Blackmont Advisory',
    description:
      'Selling a business in Melbourne? Blackmont Advisory, a Toorak-based business sale advisor, values and sells Melbourne businesses confidentially.',
    h1: 'Sell Your Business in Melbourne',
    intro:
      'Thinking it is time to sell your business? We are a Melbourne business sale advisor based in Toorak. We value your business, prepare it and take it privately to qualified buyers, from local owners to private equity.',
    points: [
      'Office in Toorak, Melbourne',
      'Confidential first conversation',
      'Every buyer under NDA and approved by you',
      LICENCE,
    ],
    overviewHeading: 'Selling a business in Melbourne',
    overview: [
      'Melbourne has one of the deepest pools of business buyers in Australia: first-time owners, operators growing through acquisition, family offices and private equity groups. The right buyer for your business is usually out there. The work is reaching them without the whole market knowing you are selling.',
      'From professional services firms in the CBD to manufacturing and industrial businesses in Moorabbin and Dandenong, we prepare each sale around the business and the buyers most likely to pay for it, and keep it confidential from the first conversation to settlement.',
    ],
    highlights: [
      'A Melbourne business sale advisor, not a call centre',
      'Private investors, family offices and private equity in our network',
      'Recent Melbourne deals in trade services, fencing and transport',
      'Fees agreed in writing before we start',
    ],
    tipsHeading: 'Preparing a business for sale in Melbourne',
    tipsIntro: 'Tips for selling a small business in Victoria, from the issues we see most often.',
    tips: [
      {
        title: 'Talk to your landlord early',
        text: 'In Victoria, assigning a lease to a buyer usually needs the landlord’s consent. Check how much term is left and start that conversation before buyers ask.',
      },
      {
        title: 'Have three years of clean financials',
        text: 'Buyers and their banks want accounts that match your tax returns and BAS, with personal and one-off expenses clearly separated.',
      },
      {
        title: 'Show it runs without you',
        text: 'Melbourne buyers pay more for a business with a team in place. Document systems and hand over key relationships before you sell.',
      },
      {
        title: 'Know who your buyer is',
        text: 'Selling a manufacturing business in Melbourne attracts different buyers than a café or a clinic. Larger businesses with steady earnings may suit private equity.',
      },
    ],
    faqs: [
      {
        q: 'How do I sell my business in Melbourne?',
        a: 'Start with a confidential conversation and a realistic valuation. We then prepare the business, approach qualified Melbourne and national buyers privately under NDA, negotiate the price and terms and manage the sale through to settlement.',
        link: { href: '/selling-a-business#how-we-work', label: 'See our sale process' },
      },
      {
        q: 'How much are business broker fees in Melbourne?',
        a: 'Most brokers charge a success fee, usually a percentage of the sale price, and some charge an upfront engagement fee. Ours are agreed in writing before we start, so there are no surprises at settlement.',
        link: { href: '/business-brokers#fees', label: 'Business broker fees explained' },
      },
      {
        q: 'Can I sell my Melbourne business to private equity?',
        a: 'If your business has consistent earnings and a team that can run it without you, private equity and family offices may be interested. We can include them in a confidential process alongside private buyers.',
      },
      {
        q: 'Will I pay capital gains tax when I sell my business?',
        a: 'Usually, yes, although small business CGT concessions can reduce or remove it. The rules are detailed, so speak to your accountant before you sell.',
      },
    ],
  },
  {
    slug: 'sydney',
    title: 'Sell My Business Sydney | Blackmont Advisory',
    description:
      'Selling a business in Sydney or NSW? Blackmont Advisory runs confidential, senior-led business sales with access to buyers across Australia.',
    h1: 'Sell Your Business in Sydney',
    intro:
      'For Sydney and New South Wales business owners who want a confidential sale, a realistic price and one senior advisor from the first call to settlement.',
    points: [
      'One senior advisor from first call to settlement',
      'Buyers from Sydney, Melbourne and nationally',
      'Every buyer under NDA and approved by you',
      LICENCE,
    ],
    overviewHeading: 'Selling a business in Sydney',
    overview: [
      'Sydney is Australia’s largest business market. That means more buyers, but also more businesses competing for their attention. A well-prepared business, presented privately to the right buyers, stands out from the listings.',
      'We are based in Melbourne and work with Sydney owners by phone and video, meeting in person when a deal needs it. You get the same senior-led process, and buyers searching nationally rather than only in Sydney.',
    ],
    highlights: [
      'Senior-led, confidential process',
      'Buyers searching nationally, not just in Sydney',
      'Recent work includes an allied health acquisition in Sydney',
      'Fees agreed in writing before we start',
    ],
    tipsHeading: 'Tips for selling a business in Sydney',
    tipsIntro: 'What makes the difference to a sale in a busy, competitive market.',
    tips: [
      {
        title: 'Price for a crowded market',
        text: 'Sydney buyers compare a lot of options. An asking price the numbers cannot support sits unsold while better-priced businesses move.',
      },
      {
        title: 'Guard confidentiality',
        text: 'In a dense market your staff, customers and competitors are close by. Share details only with buyers who have signed an NDA.',
      },
      {
        title: 'Check your lease before you list',
        text: 'Most commercial leases need the landlord’s consent to assign. Make sure there is enough term left for a buyer’s bank.',
      },
      {
        title: 'Make due diligence easy',
        text: 'Have financials, contracts and staff details organised before you start. A buyer who finds everything in order moves faster and argues less on price.',
      },
    ],
    faqs: [
      {
        q: 'Do you have an office in Sydney?',
        a: 'Our office is in Melbourne. We work with Sydney clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Why use a Melbourne-based advisor to sell a Sydney business?',
        a: 'Many buyers search nationally, so reach matters more than postcode. You get a senior advisor on your sale from start to finish and buyers from across Australia.',
      },
      {
        q: 'How long does it take to sell a business in Sydney?',
        a: 'Once on the market, most businesses sell in around 60 to 240 days, depending on the industry, the price and how well prepared the business is.',
        link: { href: '/guides/how-long-does-it-take-to-sell-a-business', label: 'How long it takes to sell a business' },
      },
      {
        q: 'How much does it cost to sell a business?',
        a: 'Budget for the broker’s fee, your lawyer, your accountant and any tax on the sale, such as capital gains tax. Small business CGT concessions may reduce the tax.',
      },
    ],
  },
  {
    slug: 'brisbane',
    title: 'Sell My Business Brisbane | Blackmont Advisory',
    description:
      'Selling a business in Brisbane or Queensland? Blackmont Advisory takes QLD businesses to buyers in Queensland and interstate, confidentially.',
    h1: 'Sell Your Business in Brisbane',
    intro:
      'For owners in Brisbane and across Queensland who want to reach serious buyers, including those moving north from Sydney and Melbourne, without exposing the sale.',
    points: [
      'Buyers from Queensland and interstate',
      'One senior advisor from first call to settlement',
      'Every buyer under NDA and approved by you',
      LICENCE,
    ],
    overviewHeading: 'Selling a business in Brisbane',
    overview: [
      'Queensland businesses often attract buyers from outside the state: owners relocating from Sydney and Melbourne, and investors looking for growth. Reaching them is often what lifts the price.',
      'We take Brisbane and Queensland businesses to those buyers privately, under NDA, with one senior advisor running the sale. We are based in Melbourne and meet in person when a deal needs it.',
    ],
    highlights: [
      'Reach buyers in Queensland and interstate',
      'Senior-led, confidential process',
      'Clients across South-East Queensland',
      'Fees agreed in writing before we start',
    ],
    tipsHeading: 'Tips for selling a business in Queensland',
    tipsIntro: 'How to make a Queensland business easier to sell, especially to an interstate buyer.',
    tips: [
      {
        title: 'Market beyond Queensland',
        text: 'Interstate buyers widen the pool and add competition. A confidential, national approach reaches them without a public listing.',
      },
      {
        title: 'Show it runs without you',
        text: 'A buyer relocating from another state needs confidence the business will keep running. A capable team in place is worth a lot.',
      },
      {
        title: 'Explain any seasonality',
        text: 'If trade rises and falls through the year, show monthly figures and explain the pattern before a buyer asks.',
      },
      {
        title: 'Plan a longer handover',
        text: 'An interstate buyer may need more time to learn the business and the local market. Offering a solid handover makes your business easier to buy.',
      },
    ],
    faqs: [
      {
        q: 'Do you have an office in Queensland?',
        a: 'Our office is in Melbourne. We work with Queensland clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Will interstate buyers look at my Queensland business?',
        a: 'Often, yes. Owners relocating from Sydney and Melbourne, and investors looking for growth, regularly consider Queensland businesses.',
      },
      {
        q: 'Can you sell a business on the Gold Coast or Sunshine Coast?',
        a: 'Yes. We act for owners across South-East Queensland, including the Gold Coast and Sunshine Coast, as well as Brisbane.',
      },
    ],
  },
  {
    slug: 'perth',
    title: 'Sell My Business Perth | Blackmont Advisory',
    description:
      'Selling a business in Perth or WA? Blackmont Advisory runs confidential sales that reach serious buyers in Western Australia and on the east coast.',
    h1: 'Sell Your Business in Perth',
    intro:
      'For owners in Perth and across Western Australia who want a confidential, senior-led sale that reaches buyers beyond the local market.',
    points: [
      'Buyers from WA and the east coast',
      'One senior advisor from first call to settlement',
      'Every buyer under NDA and approved by you',
      LICENCE,
    ],
    overviewHeading: 'Selling a business in Perth',
    overview: [
      'A business in Perth can have a smaller local pool of buyers than one on the east coast. Reaching serious buyers nationally, without exposing the sale, can make a real difference to the price and the time it takes.',
      'We run Western Australian sales with the same senior-led, confidential process we use everywhere, working with you by phone and video and meeting in person when a deal needs it.',
    ],
    highlights: [
      'Buyers from WA and the east coast',
      'Senior-led, confidential process',
      'Due diligence set up to work at a distance',
      'Fees agreed in writing before we start',
    ],
    tipsHeading: 'Tips for selling a business in Perth',
    tipsIntro: 'How to widen your buyer pool and keep a sale moving from the west.',
    tips: [
      {
        title: 'Reach east coast buyers',
        text: 'Looking beyond WA adds competition for your business. A confidential approach lets you do that without a public listing.',
      },
      {
        title: 'Make due diligence work remotely',
        text: 'Interstate buyers may review the business from a distance at first. Clear, organised financials and documents keep them engaged.',
      },
      {
        title: 'Show how results held up',
        text: 'Buyers ask how a WA business performed through different conditions. Several years of figures answer that better than one strong year.',
      },
      {
        title: 'Plan the handover',
        text: 'A buyer moving from interstate needs time to learn the business. A clear handover plan makes the purchase easier to commit to.',
      },
    ],
    faqs: [
      {
        q: 'Do you have an office in Perth?',
        a: 'Our office is in Melbourne. We work with Western Australian clients by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Why reach buyers outside Western Australia?',
        a: 'More serious buyers means more competition for your business. East coast buyers and investors regularly consider WA businesses.',
      },
      {
        q: 'How do I value my business before selling?',
        a: 'Most businesses are valued as a multiple of normalised earnings. Our calculator gives you an indicative range in a few minutes.',
        link: { href: '/business-valuation', label: 'Try the valuation calculator' },
      },
    ],
  },
  {
    // Search demand: "business valuation(s) hobart", "selling a business hobart",
    // "sell my business hobart / tasmania". The broker page covers "business brokers hobart".
    slug: 'hobart',
    title: 'Sell My Business Hobart | Valuation & Sale Advice',
    description:
      'Selling a business in Hobart or Tasmania? Get a realistic business valuation and a confidential sale that reaches Tasmanian and mainland buyers.',
    h1: 'Sell Your Business in Hobart',
    intro:
      'For Hobart and Tasmanian owners who want to know what their business is worth and sell it quietly. We value the business on a full year of trading, prepare it for buyers and take it to Tasmanian and mainland buyers under NDA.',
    points: [
      'Valuation based on a full year of trading',
      'Tasmanian and mainland buyers',
      'Every buyer under NDA and approved by you',
      LICENCE,
    ],
    overviewHeading: 'Selling a business in Hobart',
    overview: [
      'Most Hobart businesses are bought by one of two kinds of buyer: a local operator who already knows the market, or someone from the mainland who wants to move to Tasmania and buy a business when they do. The second group is larger than most owners expect, and a sale that only reaches the first rarely finds the best price.',
      'Valuation is where a Hobart sale is won or lost. Many businesses here trade around the visitor season, from the waterfront and Salamanca to the Huon Valley and the east coast, so buyers want to see how the business earns across the whole year, not just in summer. We build the valuation the way a buyer and their bank will: on normalised earnings, from at least two years of monthly figures.',
      'We work with Tasmanian owners by phone and video and meet in person when the deal needs it. One senior advisor runs the sale, from the first valuation conversation to settlement.',
    ],
    highlights: [
      'Valuations built on full-year, normalised earnings',
      'Experience with visitor-driven Hobart hospitality',
      'Buyers from Tasmania, Melbourne, Sydney and nationally',
      'Fees agreed in writing before we start',
    ],
    tipsHeading: 'Getting a Hobart business ready to sell',
    tipsIntro: 'What Tasmanian buyers, and mainland buyers looking at Tasmania, check first.',
    tips: [
      {
        title: 'Show the whole year',
        text: 'Give buyers monthly sales and profit for at least two years, so they can see the winter months as clearly as the summer peak.',
      },
      {
        title: 'Separate the business from the property',
        text: 'Many Tasmanian owners also own the building. Decide early whether you are selling the business, the freehold or both, because it changes the buyers and the valuation.',
      },
      {
        title: 'Plan the handover for a newcomer',
        text: 'A buyer from the mainland will not know your suppliers, staff or regulars. A written handover plan and a training period make the business easier to buy.',
      },
      {
        title: 'Check licences and permits',
        text: 'Liquor licences, food registrations and council permits have to move to the new owner. Confirm the process and timing with each authority before you go to market.',
      },
    ],
    faqs: [
      {
        q: 'How much is my Hobart business worth?',
        a: 'Most Tasmanian small and medium businesses are valued as a multiple of their normalised earnings, adjusted for seasonality, the lease and how much depends on the owner. Our calculator gives you an indicative range, and we can prepare a full valuation before you decide to sell.',
        link: { href: '/business-valuation', label: 'Get a business valuation' },
      },
      {
        q: 'Do I need a formal business valuation before selling in Tasmania?',
        a: 'Not always. A broker’s appraisal based on your accounts is usually enough to set a realistic asking price. A formal valuation from an accountant or valuer is worth having for a partnership buyout, a family transfer, a dispute or a lender.',
      },
      {
        q: 'Who buys businesses in Hobart?',
        a: 'Local operators expanding, people relocating from the mainland, and industry buyers in tourism, food and services. A confidential national campaign reaches all three without telling your staff or customers.',
      },
      {
        q: 'How long does it take to sell a business in Hobart?',
        a: 'Usually six to twelve months from preparation to settlement. Seasonal businesses can take longer if the figures for the quiet months are not ready, so prepare them before you list.',
        link: { href: '/guides/how-long-does-it-take-to-sell-a-business', label: 'How long it takes to sell a business' },
      },
      {
        q: 'What does it cost to sell a business in Tasmania?',
        a: 'Expect a broker’s success fee, legal fees for the sale contract and your accountant’s fees. Capital gains tax may apply, although the small business CGT concessions can reduce it, so get tax advice before you sell.',
        link: { href: '/business-brokers#fees', label: 'Business broker fees explained' },
      },
    ],
    imageAlt: 'Office buildings representing selling a business in Hobart, Tasmania with Blackmont Advisory',
  },
  {
    // Search demand: "business advisor / advisory adelaide", "sell my business
    // adelaide / south australia". The broker page covers "business brokers adelaide".
    slug: 'adelaide',
    title: 'Sell My Business Adelaide | Sale & Exit Advisory',
    description:
      'Selling a business in Adelaide or South Australia? Blackmont Advisory plans your exit, values your business and sells it confidentially.',
    h1: 'Sell Your Business in Adelaide',
    intro:
      'For Adelaide and South Australian owners who want advice before they sell, not just a listing. We help you plan the exit, value the business and run a confidential sale that reaches buyers in SA and interstate.',
    points: [
      'Exit and sale advice before you list',
      'Buyers in South Australia and interstate',
      'Every buyer under NDA and approved by you',
      LICENCE,
    ],
    overviewHeading: 'Selling a business in Adelaide',
    overview: [
      'Many Adelaide owners are a few years out from selling when they first call, and that is the best time to start. The things that lift a sale price, from clean financial records to a team that runs the business without you, take time to put in place. An advisor who sees the business early can tell you which of them matter to your likely buyers.',
      'South Australia has a wide mix of businesses: food and wine producers in the Barossa and McLaren Vale, manufacturers and engineering firms in the northern suburbs and Lonsdale, defence and construction suppliers, and health, childcare and services businesses across greater Adelaide. Each attracts a different buyer, from local competitors to interstate groups and private investors.',
      'We work with South Australian owners by phone and video and meet in person when the deal needs it. When you are ready to sell, the same senior advisor runs the sale through to settlement.',
    ],
    highlights: [
      'Exit planning and sale-readiness advice',
      'Experience with Adelaide hospitality and a multi-state NDIS provider',
      'Interstate buyers who regularly look at SA businesses',
      'Fees agreed in writing before we start',
    ],
    tipsHeading: 'Planning the sale of an Adelaide business',
    tipsIntro: 'The steps that make the biggest difference for SA owners, ideally one to three years before you sell.',
    tips: [
      {
        title: 'Start with an exit plan',
        text: 'Decide when you want to leave, what you need from the sale and whether you will stay on for a handover. It shapes everything from the valuation to the buyers we approach.',
      },
      {
        title: 'Tidy the financial records',
        text: 'Buyers and their banks want three years of accounts that match your tax returns and BAS, with personal and one-off costs clearly separated.',
      },
      {
        title: 'Secure key contracts and the lease',
        text: 'Supply agreements, customer contracts and the lease all affect value. Make sure the important ones run long enough and can transfer to a new owner.',
      },
      {
        title: 'Step back from the front line',
        text: 'A business that relies on you for sales, quoting or key relationships is harder to sell. Bring a manager or senior staff member into those roles before you go to market.',
      },
    ],
    faqs: [
      {
        q: 'How do I sell my business in Adelaide?',
        a: 'Start with a confidential conversation about your timing and goals, then a realistic valuation. We prepare the business, approach qualified buyers in SA and interstate under NDA, negotiate the price and terms and manage the sale to settlement.',
        link: { href: '/selling-a-business#how-we-work', label: 'See our sale process' },
      },
      {
        q: 'When should I start planning to sell?',
        a: 'Ideally one to three years ahead. That gives you time to fix the things that reduce value, such as owner dependence or untidy accounts, before buyers see the business.',
        link: { href: '/exit/exit-planning', label: 'Exit planning' },
      },
      {
        q: 'What is my South Australian business worth?',
        a: 'Most businesses are valued as a multiple of normalised earnings, adjusted for the industry, the size of the business and risks such as customer concentration or a short lease.',
        link: { href: '/business-valuation', label: 'Get a business valuation' },
      },
      {
        q: 'Can I sell a family business to the next generation?',
        a: 'Yes. A family transfer still needs a fair valuation, a clear agreement on price and terms, and tax advice. We can value the business and help plan the handover, or run a sale if the family decides not to buy.',
      },
      {
        q: 'Is it harder to sell a business in Adelaide than in Melbourne or Sydney?',
        a: 'The local buyer pool is smaller, but interstate buyers often see good value in Adelaide. A confidential national process brings them in alongside local buyers.',
      },
    ],
    imageAlt: 'Office buildings representing selling a business in Adelaide, South Australia with Blackmont Advisory',
  },
  {
    // Search demand: "sell my business canberra", "business valuations canberra".
    // The broker page covers "business brokers canberra".
    slug: 'canberra',
    title: 'Sell My Business Canberra | Confidential Sale & Valuation',
    description:
      'Selling a business in Canberra or the ACT? Blackmont Advisory values and sells consulting, IT, trade and service businesses confidentially.',
    h1: 'Sell Your Business in Canberra',
    intro:
      'For Canberra and ACT owners selling a services firm, a trade business or a local operation. We value your business on the strength of its contracts and team, then sell it confidentially to buyers in the ACT and nationally.',
    points: [
      'Valuation built around contracts and staff',
      'Buyers in the ACT and nationally',
      'Every buyer under NDA and approved by you',
      LICENCE,
    ],
    overviewHeading: 'Selling a business in Canberra',
    overview: [
      'Canberra’s private sector is smaller than the size of the city suggests, because so many people work for government. That shapes what sells: consulting, IT, engineering and advisory firms with government clients, and trades, health, childcare and hospitality businesses serving the suburbs and town centres.',
      'For a services firm, buyers price the contracts and the people. They will want to know when each contract ends, whether it can move to a new owner, which staff hold security clearances or key client relationships, and how much of the work you win personally. Having those answers ready before you go to market protects both the price and the timetable.',
      'For trades and local businesses, Canberra buyers look for the same things as anywhere else: steady earnings, a sound lease and a team in place. We work with ACT owners by phone and video, meet in person when the deal needs it, and run the whole sale with one senior advisor.',
    ],
    highlights: [
      'A consulting firm with more than 20 years of trading taken to market',
      'Buyers including national consultancies and private investors',
      'Valuations for services, trade and local businesses',
      'Fees agreed in writing before we start',
    ],
    tipsHeading: 'Preparing a Canberra business for sale',
    tipsIntro: 'What buyers ask about ACT businesses, and how to have the answers ready.',
    tips: [
      {
        title: 'Map your contracts',
        text: 'List every client contract with its end date, renewal options and change-of-control terms. Government panels and standing offers need particular care.',
      },
      {
        title: 'Plan for clearances and key staff',
        text: 'If your work relies on staff with security clearances or specialist skills, show buyers how those people will stay through the sale, for example with retention arrangements.',
      },
      {
        title: 'Show earnings beyond the founder',
        text: 'Buyers pay more when revenue comes from the firm’s reputation and team rather than one person. Move key relationships onto other senior staff before you sell.',
      },
      {
        title: 'Get your lease in order',
        text: 'For shops, clinics and childcare centres, check the remaining term, the options and whether the landlord must consent to a transfer.',
      },
    ],
    faqs: [
      {
        q: 'How do I sell my business in Canberra?',
        a: 'Start with a confidential conversation and a realistic valuation. We prepare the business, approach qualified buyers in the ACT and nationally under NDA, negotiate the price and terms and manage the sale through to settlement.',
        link: { href: '/selling-a-business#how-we-work', label: 'See our sale process' },
      },
      {
        q: 'How much is my Canberra business worth?',
        a: 'Most businesses are valued on a multiple of normalised earnings. For services firms, the multiple depends heavily on contract length, the spread of clients and how much relies on the founder.',
        link: { href: '/business-valuation', label: 'Get a business valuation' },
      },
      {
        q: 'Is a business with government clients worth more?',
        a: 'It can be. Long, reliable contracts reduce the risk for a buyer. The value depends on how much contract term is left and whether contracts can be novated to the new owner, which buyers will check in due diligence.',
      },
      {
        q: 'Will my staff and clients find out I am selling?',
        a: 'Not until you are ready. The business is marketed without its name, every buyer signs an NDA, and staff and clients are told at a time you agree.',
      },
      {
        q: 'How long does it take to sell a business in Canberra?',
        a: 'Usually six to twelve months. Services firms can take longer, because buyers review contracts and staff arrangements in detail.',
        link: { href: '/guides/how-long-does-it-take-to-sell-a-business', label: 'How long it takes to sell a business' },
      },
    ],
    imageAlt: 'Office buildings representing selling a business in Canberra, ACT with Blackmont Advisory',
  },
];

/* ── Buying ──────────────────────────────────────────────────── */

const BUY: LocationPageCopy[] = [
  {
    slug: 'melbourne',
    title: 'Businesses for Sale in Melbourne: Listed & Off-Market',
    description:
      'Looking to buy a business in Melbourne? Blackmont Advisory finds, values and negotiates the right business for you, on and off market, across Melbourne.',
    h1: 'Buy a Business in Melbourne',
    intro:
      'Looking to buy a business in Melbourne? We act only for you: finding businesses on and off market, checking the numbers and negotiating the price and terms.',
    points: [
      'Independent advice: we act for you.',
      'Off-market Melbourne businesses as well as listings',
      'Valuation and due diligence before you commit',
      LICENCE,
    ],
    overviewHeading: 'Buying a business in Melbourne',
    overview: [
      'Melbourne has businesses for sale in almost every industry and suburb, from cafés and clinics to trade services and manufacturing. The challenge is not finding a listing. It is finding the right business at a fair price, and knowing what you are really buying.',
      'We have helped first-time owners buy their first Melbourne business and helped established operators grow through acquisition. We search listings and broker networks, and approach owners directly about businesses that are not on the market.',
    ],
    highlights: [
      'Based in Toorak, buying across all of Melbourne',
      'Recent Melbourne acquisitions from $445,000 to $1.32M',
      'First-time buyers and operators expanding',
      'Finance, legal and accounting specialists we work with',
    ],
    tipsHeading: 'Tips for first-time business buyers in Melbourne',
    tipsIntro: 'What we tell people buying their first business in Melbourne.',
    tips: [
      {
        title: 'Consider a managed business',
        text: 'A managed or semi-managed business, with staff already in place, is often the easiest way into business ownership.',
      },
      {
        title: 'Line up finance first',
        text: 'Financing a business purchase in Melbourne usually means your own funds plus bank lending. Know your limit before you make an offer.',
      },
      {
        title: 'Check the lease',
        text: 'In Victoria, the landlord usually needs to consent to the lease being assigned to you. Check the term left and the rent before you commit.',
      },
      {
        title: 'Look beyond the listings',
        text: 'Some of the best Melbourne businesses are never advertised. An advisor with a network can approach owners directly.',
      },
    ],
    faqs: [
      {
        q: 'How do I find a business to buy in Melbourne?',
        a: 'Online listings are a start, but many good Melbourne businesses never reach them. We search listings and broker networks, and approach owners directly about businesses that are not on the market.',
        link: { href: '/buying-a-business#agent-vs-diy', label: 'How to find a business to buy' },
      },
      {
        q: 'How do I finance a business purchase in Melbourne?',
        a: 'Most purchases combine your own funds with bank lending. Some deals include vendor finance or an earn-out. Talk to your lender early so you know your limit before you make an offer.',
      },
      {
        q: 'Can I buy a Melbourne business for a business visa?',
        a: 'Many buyers do. The visa requirements are set by the Department of Home Affairs and explained by your migration agent. We help you find and buy an established business that fits the criteria they give you.',
      },
      {
        q: 'Are there manufacturing businesses for sale in Melbourne?',
        a: 'Yes, and many are sold privately rather than listed. Tell us what you are looking for and we will search on and off market.',
      },
    ],
  },
  {
    slug: 'sydney',
    title: 'Businesses for Sale in Sydney: Listed & Off-Market',
    description:
      'Looking to buy a business in Sydney? Blackmont Advisory gives independent buy-side advice in Sydney and NSW: search, valuation, negotiation and due diligence.',
    h1: 'Buy a Business in Sydney',
    intro:
      'Buying a business in Sydney or New South Wales? We work only for you, from finding the right business to negotiating the deal and getting you to settlement.',
    points: [
      'Independent advice: we act for you.',
      'Businesses on and off market',
      'Valuation and due diligence before you commit',
      LICENCE,
    ],
    overviewHeading: 'Buying a business in Sydney',
    overview: [
      'Sydney has more businesses for sale than anywhere else in Australia, which makes it easy to look and hard to choose. Clear criteria, an independent view of the price and careful due diligence protect you from paying too much.',
      'We have helped clients buy businesses in Sydney, including an allied health business for a first-time owner. We work with Sydney buyers by phone and video, and meet in person when a deal needs it.',
    ],
    highlights: [
      'Recent Sydney acquisition: allied health, $475,000',
      'Independent of the seller and their broker',
      'On- and off-market search',
      'Due diligence with your accountant and lawyer',
    ],
    tipsHeading: 'Tips for buying a business in Sydney',
    tipsIntro: 'How to buy well in Australia’s busiest business market.',
    tips: [
      {
        title: 'Narrow your criteria',
        text: 'Decide industry, area, size and budget before you start. In a market this size, a clear brief saves months.',
      },
      {
        title: 'Check the numbers yourself',
        text: 'The asking price is the seller’s view. Value the business on its verified earnings before you make an offer.',
      },
      {
        title: 'Line up finance early',
        text: 'Sellers take buyers with finance in place more seriously, and you will know exactly what you can afford.',
      },
      {
        title: 'Read the lease closely',
        text: 'Rent is a major cost in Sydney. Check the term left, rent reviews and whether the lease can be assigned to you.',
      },
    ],
    faqs: [
      {
        q: 'Do you have an office in Sydney?',
        a: 'Our office is in Melbourne. We work with Sydney buyers by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Can you find off-market businesses in Sydney?',
        a: 'Yes. Alongside listings and broker networks, we approach owners directly about businesses that are not advertised.',
      },
      {
        q: 'Can a first-time buyer buy a business in Sydney?',
        a: 'Yes. Recent work includes buying a fully managed allied health business in Sydney for a first-time business owner.',
        link: { href: '/buying-a-business#recent-acquisitions', label: 'See recent acquisitions' },
      },
    ],
  },
  {
    slug: 'brisbane',
    title: 'Businesses for Sale in Brisbane: Listed & Off-Market',
    description:
      'Looking to buy a business in Brisbane or Queensland? Blackmont Advisory finds, values and negotiates the right QLD business for you, on and off market.',
    h1: 'Buy a Business in Brisbane',
    intro:
      'Buying a business in Brisbane or moving to Queensland to buy one? We find, check and negotiate the right business for you, working only on your side of the deal.',
    points: [
      'Independent advice: we act for you.',
      'Help for buyers relocating from interstate',
      'Valuation and due diligence before you commit',
      LICENCE,
    ],
    overviewHeading: 'Buying a business in Brisbane',
    overview: [
      'Many people buying a business in Queensland are moving there to do it. That makes independent advice more important: you are learning a new market as well as a new business.',
      'We search Brisbane and South-East Queensland on and off market, check the numbers behind the asking price, and plan a handover that gives you time to settle in.',
    ],
    highlights: [
      'Buyers relocating to Queensland',
      'Brisbane, Gold Coast and Sunshine Coast',
      'Independent of the seller and their broker',
      'A handover planned around your move',
    ],
    tipsHeading: 'Tips for buying a business in Queensland',
    tipsIntro: 'What to check when buying in Brisbane, especially if you are moving from interstate.',
    tips: [
      {
        title: 'Visit before you commit',
        text: 'See the business trading, more than once if you can, and spend time in the area before you make an offer.',
      },
      {
        title: 'Check for seasonality',
        text: 'Some Queensland businesses, particularly on the coast, are seasonal. Look at monthly figures, not just the annual total.',
      },
      {
        title: 'Plan your move and handover',
        text: 'Agree a handover long enough for you to learn the business and meet customers and suppliers.',
      },
      {
        title: 'Line up finance early',
        text: 'Know your borrowing limit and deposit before you make an offer, especially if you are also buying a home.',
      },
    ],
    faqs: [
      {
        q: 'Do you have an office in Queensland?',
        a: 'Our office is in Melbourne. We work with Queensland buyers by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'I am moving to Queensland. Can you help me buy a business before I arrive?',
        a: 'Yes. We can search, shortlist and check businesses for you, so your time on the ground is spent on the ones worth seeing.',
      },
      {
        q: 'Can you help me buy a business on the Gold Coast or Sunshine Coast?',
        a: 'Yes. We help buyers across South-East Queensland as well as Brisbane.',
      },
    ],
  },
  {
    slug: 'perth',
    title: 'Businesses for Sale in Perth: Listed & Off-Market',
    description:
      'Looking to buy a business in Perth or WA? Blackmont Advisory gives independent buy-side advice: search, valuation, negotiation and due diligence.',
    h1: 'Buy a Business in Perth',
    intro:
      'Buying a business in Perth or across Western Australia? We act only for you, from finding the right business to negotiating the deal and the handover.',
    points: [
      'Independent advice: we act for you.',
      'Businesses on and off market',
      'Valuation and due diligence before you commit',
      LICENCE,
    ],
    overviewHeading: 'Buying a business in Perth',
    overview: [
      'The Western Australian market has its own rhythm, and some businesses rise and fall with the wider WA economy. Understanding how a business performed through different conditions is key to paying the right price.',
      'We search Perth and WA on and off market, check the numbers behind the asking price, and negotiate on your behalf, working with you by phone and video and meeting in person when a deal needs it.',
    ],
    highlights: [
      'Independent of the seller and their broker',
      'On- and off-market search across WA',
      'Several years of results checked, not just one',
      'Due diligence with your accountant and lawyer',
    ],
    tipsHeading: 'Tips for buying a business in Perth',
    tipsIntro: 'What to look at closely when buying in Western Australia.',
    tips: [
      {
        title: 'Look at several years of results',
        text: 'Some WA businesses move with the resources sector. Check how results held up over a few years, not just the latest one.',
      },
      {
        title: 'Understand the customers',
        text: 'If a few large customers make up most of the revenue, find out how secure those relationships are before you buy.',
      },
      {
        title: 'Line up finance early',
        text: 'Know your limit before you make an offer. Sellers take buyers with finance in place more seriously.',
      },
      {
        title: 'Agree the handover',
        text: 'Agree how long the seller will stay to train you and introduce you to customers and suppliers.',
      },
    ],
    faqs: [
      {
        q: 'Do you have an office in Perth?',
        a: 'Our office is in Melbourne. We work with Western Australian buyers by phone and video, and meet in person when a deal needs it.',
      },
      {
        q: 'Can you find off-market businesses in Perth?',
        a: 'Yes. Alongside listings and broker networks, we approach owners directly about businesses that are not advertised.',
      },
      {
        q: 'How much should I pay for a business in Perth?',
        a: 'Most businesses sell for a multiple of their normalised earnings, depending on industry, size and risk. Value it on verified earnings, not the asking price.',
        link: { href: '/business-valuation#formula', label: 'How businesses are valued' },
      },
    ],
  },
];

function withPlace(copy: LocationPageCopy): LocationPage {
  const place = brokerLocationBySlug(copy.slug);
  if (!place) throw new Error(`No broker location for "${copy.slug}"`);
  return { ...copy, place };
}

export const SELL_LOCATIONS: LocationPage[] = SELL.map(withPlace);
export const BUY_LOCATIONS: LocationPage[] = BUY.map(withPlace);

export const sellLocationBySlug = (slug: string) => SELL_LOCATIONS.find((l) => l.slug === slug);
export const buyLocationBySlug = (slug: string) => BUY_LOCATIONS.find((l) => l.slug === slug);

/* ── Process steps, shared by city and suburb pages ──────────── */

export const SELL_STEPS: Tip[] = [
  { title: 'A private conversation', text: 'We talk about your business, your timing and what you want next.' },
  { title: 'Valuation and preparation', text: 'We give you a realistic price range and prepare an Information Memorandum and the documents buyers will ask for.' },
  { title: 'Confidential buyer outreach', text: 'We approach qualified buyers privately. Each signs an NDA and you approve them before they see any details.' },
  { title: 'Negotiation and due diligence', text: 'We weigh up offers on price and terms and manage due diligence with your accountant and lawyer.' },
  { title: 'Settlement and handover', text: 'We take the sale through contracts and settlement, then help with a smooth handover.' },
];

export const BUY_STEPS: Tip[] = [
  { title: 'Your brief', text: 'We agree what you want to buy: industry, area, size, budget and how hands-on you want to be.' },
  { title: 'The search', text: 'We search listings and broker networks, and approach owners directly about businesses that are not advertised.' },
  { title: 'Valuation', text: 'We check the earnings behind the asking price and tell you what the business is really worth.' },
  { title: 'Negotiation and due diligence', text: 'We negotiate price and terms for you, then work with your accountant and lawyer to check everything.' },
  { title: 'Settlement and handover', text: 'We take the deal to settlement and make sure the handover is properly planned.' },
];
