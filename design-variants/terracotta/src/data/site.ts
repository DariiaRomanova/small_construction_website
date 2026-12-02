import type { HeroImage, Locale, NavigationSection } from './types';
import heroDesktop from '../assets/images/service-fence-modern.png';
import { content, locales } from './locales';
import { publishedProjects } from './projects';
import { contactForm, safeFormEndpoint } from './form';

// A conditional section is enabled for every locale together.
export const privacyReady = locales.every(
  (lang) => content[lang].sections.privacy.paragraphs.length > 0,
);
export const faqReady = locales.every(
  (lang) => content[lang].sections.faq.items.length > 0,
);
// Demo content is gated by the same setting that marks this site noindex.
export const sitePreview = true;
// Explicitly marked fictional copy approved for the current noindex preview.
// Disable this before a real public launch; real reviews need verified sources.
export const demoReviewsEnabled = true;
export const reviewsReady =
  sitePreview &&
  demoReviewsEnabled &&
  locales.every((lang) => content[lang].sections.reviews.items.length > 0);
export const formEndpoint =
  privacyReady && locales.every((lang) => contactForm.notice[lang].trim())
    ? safeFormEndpoint(contactForm.endpoint)
    : null;
export const about: Record<Locale, readonly string[]> = {
  es: [],
  ru: [],
  en: [],
};
export const aboutReady = locales.every((lang) => about[lang].length > 0);
export const serviceArea: Record<Locale, string | null> = {
  es: 'Valencia',
  ru: 'Валенсия',
  en: 'Valencia',
};

export const site: {
  companyName: string | null;
  publishedNavigationSections: readonly NavigationSection[];
  whatsappNumber: string | null;
  heroImage: HeroImage | null;
  showHeroPlaceholder: boolean;
} = {
  companyName: null,
  publishedNavigationSections: [
    'servicios',
    'zona-de-trabajo',
    'como-trabajamos',
    ...(reviewsReady ? ['opiniones' as const] : []),
    ...(publishedProjects.length ? ['trabajos' as const] : []),
  ],
  whatsappNumber: null,
  // Approved Valencia mockup illustration; not a completed company job.
  heroImage: {
    src: heroDesktop,
    desktopPosition: 'center',
    mobilePosition: 'center',
  },
  showHeroPlaceholder: false,
};
