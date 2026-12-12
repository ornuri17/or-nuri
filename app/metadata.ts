import { Metadata } from 'next';
import { JOB_TITLE, SITE_CONFIG } from './lib/constants';
import { CONTENT, LOCALE_PATH, type Locale } from './lib/content';
import { faqPageSchema } from './lib/aeo';

/**
 * SEO Metadata Configuration
 */

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: `${SITE_CONFIG.url}/`,
  },
  keywords: [
    'Or Nuri',
    'אור נורי',
    'AI Tech Leader',
    'Machine Learning Expert',
    'AI Startup Founder',
    'Tech Lead',
    'Senior Tech Lead',
    'monday.com',
    'WorkForms',
    'CTO',
    'ML Engineering',
    'Artificial Intelligence',
    'AI Advisory',
    'Technical Leadership',
    'Startup Advisor',
    'Zell Entrepreneurship',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_CONFIG.url}/`,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: 'https://or-nuri.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: 'https://or-nuri.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.title,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

/**
 * JSON-LD Structured Data
 */
const PERSON_ID = `${SITE_CONFIG.url}/#person`;

export const personSchema = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE_CONFIG.name,
  alternateName: [SITE_CONFIG.hebrewName, 'Or Nuri (אור נורי)'],
  givenName: 'Or',
  familyName: 'Nuri',
  url: `${SITE_CONFIG.url}/`,
  mainEntityOfPage: `${SITE_CONFIG.url}/`,
  image: {
    '@type': 'ImageObject',
    url: `${SITE_CONFIG.url}/images/or-nuri-professional.jpg`,
    width: 533,
    height: 800,
    caption: 'Or Nuri',
  },
  jobTitle: JOB_TITLE,
  hasOccupation: {
    '@type': 'Occupation',
    name: JOB_TITLE,
    description: 'Leads strategic AI initiatives across R&D at monday.com.',
  },
  description:
    `${JOB_TITLE} at monday.com, leading strategic AI initiatives across R&D, including autonomous AI agents that find and fix accessibility issues end to end. Previously tech led monday.com's AI-first Collaborative Work Management group. MSc in Machine Learning & Data Science from Reichman University (IDC Herzliya). Founder of adjusti.co, acquired by Teikametrics in 2020. Startup advisor specializing in AI integration and technical architecture.`,
  worksFor: {
    '@type': 'Organization',
    name: 'monday.com',
    url: 'https://monday.com',
    sameAs: 'https://www.wikidata.org/wiki/Q56919550',
  },
  alumniOf: [
    {
      '@type': 'CollegeOrUniversity',
      name: 'Reichman University',
      alternateName: ['IDC Herzliya', 'Interdisciplinary Center Herzliya'],
      url: 'https://www.runi.ac.il/en/',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Zell Entrepreneurship Program',
      url: 'https://www.runi.ac.il/en/research-institutes/entrepreneurship/zell/',
    },
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'MSc, Machine Learning & Data Science',
      credentialCategory: 'degree',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Reichman University (IDC Herzliya)' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'BSc, Computer Science',
      credentialCategory: 'degree',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Reichman University (IDC Herzliya)' },
    },
  ],
  knowsAbout: [
    'AI Agents', 'Artificial Intelligence', 'Machine Learning', 'Engineering Leadership',
    'Entrepreneurship', 'Technical Leadership', 'MLOps', 'Scalability',
    'Site Reliability Engineering', 'Startup Advisory', 'Ecommerce Market Intelligence',
    'Web Accessibility', 'AI Adoption in R&D', 'Bootstrapping',
  ],
  knowsLanguage: ['English', 'Hebrew'],
  nationality: { '@type': 'Country', name: 'Israel' },
  sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.crunchbase, SITE_CONFIG.github],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'professional inquiry',
    url: SITE_CONFIG.calendar,
    availableLanguage: ['English', 'Hebrew'],
  },
};

/** adjusti.co: founded by Or Nuri (schema.org has no "founderOf" on Person, so the link goes this way). */
export const adjustiSchema = {
  '@type': 'Organization',
  '@id': `${SITE_CONFIG.url}/#adjusti`,
  name: 'adjusti.co',
  url: 'https://adjusti.co',
  description:
    'Bootstrapped ecommerce market intelligence platform monitoring Amazon and Walmart. Acquired by Teikametrics in 2020.',
  foundingDate: '2019',
  founder: { '@id': PERSON_ID },
  subjectOf: {
    '@type': 'NewsArticle',
    headline: 'Teikametrics Acquires Adjusti.co to Provide Market Intelligence for Amazon and Walmart',
    url: 'https://www.businesswire.com/news/home/20201014005161/en/Teikametrics-Acquires-Adjusti.co-to-Provide-Market-Intelligence-for-Amazon-and-Walmart',
    datePublished: '2020-10-14',
  },
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_CONFIG.url}/#website`,
  url: `${SITE_CONFIG.url}/`,
  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.hebrewName,
  description: SITE_CONFIG.description,
  inLanguage: ['en', 'he'],
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
  about: { '@id': PERSON_ID },
};

/** Sitewide graph, rendered in the root layout on every page. */
export const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [personSchema, adjustiSchema, websiteSchema],
};

/** hreflang links between the English and Hebrew homepages. */
export const homeLanguageAlternates = {
  en: `${SITE_CONFIG.url}${LOCALE_PATH.en}`,
  he: `${SITE_CONFIG.url}${LOCALE_PATH.he}`,
  'x-default': `${SITE_CONFIG.url}${LOCALE_PATH.en}`,
};

/** Homepage-only graph: ProfilePage + FAQ, in the page's language (app/page.tsx and app/he/page.tsx). */
export function homeJsonLd(locale: Locale) {
  const content = CONTENT[locale];
  const pageUrl = `${SITE_CONFIG.url}${LOCALE_PATH[locale]}`;
  const otherLocale: Locale = locale === 'en' ? 'he' : 'en';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#profilepage`,
        url: pageUrl,
        name: content.SITE_CONFIG.title,
        description: content.SITE_CONFIG.description,
        inLanguage: locale,
        isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
        mainEntity: { '@id': PERSON_ID },
        // The same profile in the other language.
        relatedLink: `${SITE_CONFIG.url}${LOCALE_PATH[otherLocale]}`,
      },
      // Built from the FAQ that is visible on the page, so markup and content always match.
      faqPageSchema(
        `${pageUrl}#faq`,
        content.FAQ_CONTENT.items.map(({ question, answer }) => ({ q: question, a: answer })),
        locale,
      ),
    ],
  };
}
