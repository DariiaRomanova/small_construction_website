import type { Locale } from '../../data/types';
export const copy = {
  es: {
    prev: 'Servicio anterior',
    next: 'Servicio siguiente',
    scroll: 'Desliza',
    chapter: 'Capítulo',
    strip: 'Servicios',
    preview: 'Versión de demostración · noindex',
    fence: 'Servicio principal',
    open: 'Ver detalles',
  },
  ru: {
    prev: 'Предыдущая услуга',
    next: 'Следующая услуга',
    scroll: 'Листайте',
    chapter: 'Глава',
    strip: 'Услуги',
    preview: 'Демонстрационная версия · noindex',
    fence: 'Основная услуга',
    open: 'Подробнее',
  },
  en: {
    prev: 'Previous service',
    next: 'Next service',
    scroll: 'Scroll',
    chapter: 'Chapter',
    strip: 'Services',
    preview: 'Demo version · noindex',
    fence: 'Primary service',
    open: 'Details',
  },
} satisfies Record<Locale, Record<string, string>>;
