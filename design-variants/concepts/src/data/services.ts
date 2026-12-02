import type { Locale, ServiceId, ServicePriceUnit } from './types';

export const serviceIds = [
  'fences',
  'wells',
  'stone',
  'paths',
  'drainage',
  'clearing',
  'trees',
  'stumps',
] as const satisfies readonly ServiceId[];

// Illustrative ranges approved for the noindex preview only.
export const samplePrices: Record<
  ServiceId,
  [number, number, ServicePriceUnit]
> = {
  fences: [95, 160, 'm'],
  wells: [280, 500, 'm'],
  stone: [120, 220, 'm2'],
  paths: [20, 40, 'm2'],
  drainage: [40, 80, 'm'],
  clearing: [0.8, 2.5, 'm2'],
  trees: [120, 350, 'tree'],
  stumps: [90, 220, 'stump'],
};

export function formatSamplePrice(
  id: ServiceId,
  lang: Locale,
  units: Record<ServicePriceUnit, string>,
) {
  const [min, max, unit] = samplePrices[id];
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: min < 1 ? 2 : 0,
  });
  const range = `${format.format(min)}–${format.format(max)}`;
  return `${lang === 'en' ? `€${range}` : `${range} €`} / ${units[unit]}`;
}
