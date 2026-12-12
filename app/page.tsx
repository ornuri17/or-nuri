import type { Metadata } from 'next';
import HomePage from '@/app/components/HomePage';
import { homeLanguageAlternates } from '@/app/metadata';

export const metadata: Metadata = {
  alternates: {
    canonical: homeLanguageAlternates.en,
    languages: homeLanguageAlternates,
  },
};

export default function Home() {
  return <HomePage locale="en" />;
}
