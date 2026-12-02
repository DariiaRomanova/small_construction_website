import type { Locale, PageContent } from '../types';
import { es } from './es';
import { ru } from './ru';
import { en } from './en';

export const locales = ['es', 'ru', 'en'] as const satisfies readonly Locale[];
export const content = { es, ru, en } satisfies Record<Locale, PageContent>;
