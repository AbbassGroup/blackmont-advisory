/**
 * Client reviews, as supplied by Blackmont (8 Dec 2026). Spelling, grammar and
 * name capitalisation are lightly tidied; the meaning is unchanged. Add a review here only with the
 * reviewer's permission, and only if it is about buying, selling or exiting a
 * business.
 *
 * No Review / AggregateRating schema: Google ignores self-published reviews of
 * your own business for rich results, so these are page content only.
 */
export type Testimonial = {
  name: string;
  /** e.g. "Principal Lawyer"; leave out when unknown. */
  role?: string;
  rating: 5 | 4 | 3 | 2 | 1;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Tom Sellwood',
    rating: 5,
    quote:
      'Sadeq has been a great sounding board as we work through our first business acquisition. He gives clear, practical second opinions on deals, quickly spotting strengths and weakness as well as identifying red flags and the right questions that need asking, such as contract security and how a business is structured. His valuation approach, which weights recent years’ earnings, gave me a much more grounded view of what a business is really worth. He has helped us walk away from businesses that we felt looked good and gave us confidence in our decision to not proceed with the deal. I’d recommend him to any first-time buyer who wants an experienced, straight-talking perspective.',
  },
  {
    name: 'Petra Law',
    rating: 5,
    quote:
      'I have had the pleasure of working with Sadeq on a number of transactions over several years. He consistently puts his clients’ best interests first and has the depth of knowledge to advise confidently on a wide range of matters. He is also an excellent negotiator who gets deals across the line. I highly recommend that anyone looking to buy, sell or exit their business speak to Sadeq at Blackmont Advisory.',
  },
  {
    name: 'Sajjad Hosseini',
    rating: 5,
    quote:
      'Sadeq was absolutely fabulous to work with! He is thorough, diligent and overall a delight to work with. I would highly recommend him to potential clients. Thanks again, Sadeq.',
  },
  {
    name: 'Lei Praytil',
    role: 'Principal Lawyer',
    rating: 5,
    quote:
      'I have worked with Sadeq on a few sale and purchase of business transactions over the last few months. He’s professional, patient, with in-depth industry knowledge and reliable to work with. I would definitely recommend him to any sellers who wish to sell their business!',
  },
  {
    name: 'Dan Laki',
    rating: 5,
    quote:
      'My experience with Blackmont was exceptional. As someone new to the process of purchasing a business, Sadeq made everything smooth and seamless. He was informative, responsive, and took the time to answer all of my questions in detail. I would definitely work with them again.',
  },
];
