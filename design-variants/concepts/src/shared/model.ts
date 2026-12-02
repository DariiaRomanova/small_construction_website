// One normalized view of the shared content, so every concept renders the
// same facts (copy, services, demo prices, reviews) with its own layout.
import { content } from '../data/locales';
import { serviceIds, formatSamplePrice } from '../data/services';
import {
  serviceImages,
  drainageInstallationImage,
  clearingBefore,
  clearingAfter,
} from '../data/service-images';
import { reviewsReady, serviceArea, sitePreview, site } from '../data/site';
import type { Locale, ServiceId } from '../data/types';

export type ConceptId = 'almanaque' | 'plano' | 'horizonte' | 'azulejo';
export const conceptIds: readonly ConceptId[] = [
  'almanaque',
  'plano',
  'horizonte',
  'azulejo',
];
export const locales: readonly Locale[] = ['es', 'ru', 'en'];

export function buildModel(lang: Locale) {
  const page = content[lang];
  const s = page.sections;
  const services = serviceIds.map((id: ServiceId, index) => ({
    id,
    index,
    no: String(index + 1).padStart(2, '0'),
    primary: id === 'fences',
    title: s.services.items[id].title,
    description: s.services.items[id].description,
    estimate: s.services.items[id].estimate,
    imageAlt: s.services.items[id].imageAlt,
    image: serviceImages[id],
    price: sitePreview
      ? formatSamplePrice(id, lang, s.services.priceUnits)
      : s.services.priceOnRequest,
  }));
  return {
    lang,
    page,
    s,
    services,
    byId: Object.fromEntries(services.map((x) => [x.id, x])) as Record<
      ServiceId,
      (typeof services)[number]
    >,
    drainageInstallationImage,
    clearing: { before: clearingBefore, after: clearingAfter },
    reviews: reviewsReady ? s.reviews : null,
    faq: s.faq.items.length ? s.faq : null,
    area: serviceArea[lang] ?? '',
    company: site.companyName ?? page.header.companyPlaceholder,
    whatsappNumber: site.whatsappNumber,
    sitePreview,
  };
}
export type Model = ReturnType<typeof buildModel>;

export const href = (concept: ConceptId, lang: Locale) =>
  `/${concept}/${lang}/`;

/** Compose the first WhatsApp message from what the visitor picked. */
export function composeMessage(
  lang: Locale,
  p: {
    service?: string;
    municipality?: string;
    size?: string;
    photos?: boolean;
  },
): string {
  const t = {
    es: [
      'Hola, quiero pedir una valoración.',
      'Trabajo',
      'Municipio',
      'Medidas aproximadas',
      'Puedo enviar fotografías de la parcela.',
    ],
    ru: [
      'Здравствуйте, хочу запросить оценку.',
      'Работы',
      'Населённый пункт',
      'Примерные размеры',
      'Могу отправить фотографии участка.',
    ],
    en: [
      'Hello, I would like to request an estimate.',
      'Work',
      'Municipality',
      'Approximate size',
      'I can send photos of the plot.',
    ],
  }[lang];
  const lines = [t[0]];
  if (p.service) lines.push(`${t[1]}: ${p.service}`);
  if (p.municipality?.trim()) lines.push(`${t[2]}: ${p.municipality.trim()}`);
  if (p.size?.trim()) lines.push(`${t[3]}: ${p.size.trim()}`);
  if (p.photos) lines.push(t[4]);
  return lines.join('\n');
}
