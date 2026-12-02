import { serviceIds } from './services.ts';
import type { FormField, Locale } from './types';

export interface FormValues {
  municipality: string;
  services: readonly string[];
  description: string;
  contact: string;
  name: string;
}

export function validateForm(values: FormValues): FormField[] {
  const errors: FormField[] = [];
  if (!values.municipality.trim() || values.municipality.trim().length > 120)
    errors.push('municipality');
  const allowed = new Set<string>([...serviceIds, 'other']);
  if (
    !values.services.length ||
    values.services.some((value) => !allowed.has(value))
  )
    errors.push('services');
  if (!values.description.trim() || values.description.trim().length > 3000)
    errors.push('description');
  const contact = values.contact.trim();
  const digits = contact.replace(/\D/g, '');
  const email =
    contact.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const phone =
    /^[+\d\s().-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15;
  if (!email && !phone) errors.push('contact');
  return errors;
}

export function acceptedReceipt(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const receipt = value as Record<string, unknown>;
  return (
    receipt['accepted'] === true &&
    typeof receipt['submissionId'] === 'string' &&
    receipt['submissionId'].trim().length > 0
  );
}

export function safeFormEndpoint(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !url.hash &&
      !url.search
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export interface ContactFormConfig {
  endpoint: string | null;
  // Approved short notices, including the same publication decision in all locales.
  notice: Record<Locale, string>;
}
export const contactForm: ContactFormConfig = {
  endpoint: null,
  notice: { es: '', ru: '', en: '' },
};
