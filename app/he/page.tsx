import type { Metadata } from 'next';
import HomePage from '@/app/components/HomePage';
import { homeLanguageAlternates, metadata as siteMetadata } from '@/app/metadata';
import { HE } from '@/app/lib/constants.he';

/**
 * The Hebrew homepage. The root layout renders <html lang="en">, so after the build
 * scripts/localize-html.mjs sets lang="he" dir="rtl" on this page's HTML.
 */
const { title, description } = HE.SITE_CONFIG;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: homeLanguageAlternates.he,
    languages: homeLanguageAlternates,
  },
  openGraph: {
    ...siteMetadata.openGraph,
    locale: 'he_IL',
    alternateLocale: ['en_US'],
    url: homeLanguageAlternates.he,
    title,
    description,
  },
  twitter: {
    ...siteMetadata.twitter,
    title,
    description,
  },
};

export default function HebrewHome() {
  return <HomePage locale="he" />;
}
