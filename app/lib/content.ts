/**
 * All page content by language. Components read it through useContent() (app/lib/i18n.tsx),
 * so one set of components renders both / (English) and /he/ (Hebrew).
 */
import {
  ABOUT_CONTENT,
  ADVISORY_CONTENT,
  CONTACT_CONTENT,
  EDUCATION,
  EXPERIENCE_TIMELINE,
  EXPERTISE_AREAS,
  FAQ_CONTENT,
  HERO_CONTENT,
  LEADERSHIP_PILLARS,
  MEDIA_COVERAGE,
  NAV_ITEMS,
  PRACTICAL_DETAILS,
  PROOF_STRIP,
  SITE_CONFIG,
  SPEAKING_CONTENT,
  SUCCESS_STORIES,
  UI_TEXT,
} from './constants';
import { HE } from './constants.he';

export const EN = {
  SITE_CONFIG,
  HERO_CONTENT,
  PRACTICAL_DETAILS,
  PROOF_STRIP,
  ABOUT_CONTENT,
  EDUCATION,
  EXPERIENCE_TIMELINE,
  LEADERSHIP_PILLARS,
  EXPERTISE_AREAS,
  SUCCESS_STORIES,
  MEDIA_COVERAGE,
  SPEAKING_CONTENT,
  ADVISORY_CONTENT,
  FAQ_CONTENT,
  CONTACT_CONTENT,
  NAV_ITEMS,
  UI: UI_TEXT,
};

export type SiteContent = typeof EN;
export type Locale = 'en' | 'he';

export const CONTENT: Record<Locale, SiteContent> = { en: EN, he: HE };

/** Path of the homepage in each language (trailingSlash: true). */
export const LOCALE_PATH: Record<Locale, string> = { en: '/', he: '/he/' };
