'use client';

import { createContext, useContext } from 'react';
import { CONTENT, type Locale } from './content';

const LocaleContext = createContext<Locale>('en');

/** Sets the language for every section below it. Pages without it (404) render in English. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** The page content in the current language. */
export function useContent() {
  return CONTENT[useContext(LocaleContext)];
}
