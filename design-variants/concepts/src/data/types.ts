import type { ImageMetadata } from 'astro';

export type Locale = 'es' | 'ru' | 'en';

export interface ContactActionContent {
  cta: string;
  externalLinkHint: string;
}

export interface HeroContent extends ContactActionContent {
  eyebrow: string;
  title: string;
  description: string;
  imagePlaceholder: string;
  imageAlt: string;
}

export interface PageContent {
  title: string;
  description: string;
  header: HeaderContent;
  hero: HeroContent;
  sections: SectionsContent;
}

export type ServiceId =
  | 'fences'
  | 'wells'
  | 'stone'
  | 'paths'
  | 'drainage'
  | 'clearing'
  | 'trees'
  | 'stumps';
export type FormField = 'municipality' | 'services' | 'description' | 'contact';
export type ServicePriceUnit = 'm' | 'm2' | 'tree' | 'stump';

export interface FormContent {
  title: string;
  municipality: string;
  services: string;
  description: string;
  contact: string;
  name: string;
  other: string;
  servicesHint: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
  noticePlaceholder: string;
  errors: Record<FormField, string>;
  dirtyTitle: string;
  dirtyText: string;
  stay: string;
  leave: string;
}

export interface SectionsContent {
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    close: string;
    estimateLabel: string;
    samplePriceLabel: string;
    priceNote: string;
    priceOnRequest: string;
    quoteLink: string;
    priceUnits: Record<ServicePriceUnit, string>;
    items: Record<
      ServiceId,
      { title: string; description: string; imageAlt: string; estimate: string }
    >;
    media: {
      before: string;
      after: string;
      installation: string;
      result: string;
      drainageInstallationAlt: string;
    };
  };
  area: {
    eyebrow: string;
    title: string;
    placeholder: string;
    description: string;
    cta: string;
    aboutTitle: string;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: readonly { title: string; text: string }[];
    hint: string;
    cta: string;
  };
  gallery: { title: string; intro: string; cta: string };
  faq: {
    eyebrow: string;
    title: string;
    items: readonly { question: string; answer: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    numberLabel: string;
    privacyLink: string;
  };
  whatsappDialog: {
    title: string;
    floatingLabel: string;
    description: string;
    cancel: string;
    confirm: string;
    contact: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    demoLabel: string;
    disclaimer: string;
    authorHint: string;
    ratingLabel: string;
    items: readonly { author: string; service: ServiceId; text: string }[];
  };
  form: FormContent;
  footer: { contact: string; privacy: string };
  privacy: { title: string; back: string; paragraphs: readonly string[] };
}

export interface ProjectPhoto {
  id: string;
  image: ImageMetadata;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export interface Project {
  id: string;
  approved: boolean;
  real: boolean;
  photos: readonly ProjectPhoto[];
}

export type NavigationSection =
  | 'servicios'
  | 'zona-de-trabajo'
  | 'como-trabajamos'
  | 'trabajos'
  | 'opiniones';

export interface HeaderContent {
  companyPlaceholder: string;
  skipLink: string;
  navigationLabel: string;
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
  links: Record<NavigationSection, string>;
}

export interface HeroImage {
  src: ImageMetadata;
  mobileSrc?: ImageMetadata;
  desktopPosition: string;
  mobilePosition: string;
}
