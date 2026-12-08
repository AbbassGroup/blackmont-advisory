import type { Metadata } from 'next';

const SITE_URL = 'https://blackmontadvisory.com';
const OG_IMAGE = '/assets/blackmont-og.png';
const DESCRIPTION =
  'Blackmont Advisory is a boutique, senior-led M&A firm. We manage confidential business sales for owners and act as exclusive buyer advocates for acquirers across Australia and beyond.';

// NOTE: openGraph/twitter are REPLACED (not deep-merged) by Next.js, so this
// block re-declares images/siteName/locale to keep the root layout's defaults.
export const landingMetadata: Metadata = {
  // Keep the <title> under ~60 characters so Google shows it untruncated.
  // Brand first: the homepage should be the result for "blackmont broker" and
  // similar brand searches, rather than /business-brokers competing for them.
  title: 'Blackmont Advisory | Business Brokers & M&A Advisors',
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: SITE_URL,
    siteName: 'Blackmont Advisory',
    title: 'Blackmont Advisory | Trusted M&A Advisory',
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Blackmont Advisory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blackmont Advisory | Trusted M&A Advisory',
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export const landingStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Blackmont Advisory',
  description: DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo.png`,
  image: `${SITE_URL}${OG_IMAGE}`,
  email: 'info@blackmontadvisory.com',
  areaServed: 'AU',
  address: { '@type': 'PostalAddress', addressCountry: 'AU' },
  knowsAbout: [
    'Mergers and Acquisitions',
    'Business Sales',
    'Buyer Advocacy',
    'Deal Structuring',
    'Business Valuation',
  ],
};
