# Объединённый фотомакет · 16 ноября 2026 года

Перенесён утверждённый «Фотожурнал» с секцией выбора задачи из «Результат в центре»
и демонстрационными отзывами. Это обновление Astro-проекта; опубликованная отдельно
визуализация Sites не является production-размещением этого репозитория.

- Первоначальная фотополоса под Hero позднее стала слайдером из восьми кадров. В R31 самостоятельный слайдер убран. Актуальный порядок описан в [DESIGN.md](../DESIGN.md).
- Services: один кадр с подписью и описанием на всех ширинах, восемь плиток-кнопок,
  aria-pressed, сохранение фокуса и состояния дренажа. Без JS — нативные details,
  первый открыт, оба кадра дренажа доступны с подписями.
- После Services расположен тёмный блок расчистки до/после. Цены и география
  поддержаны снимками; у процесса круглые номера, FAQ расположен в двух колонках,
  контакты оформлены на тёмном фоне с фотографией вместо отсутствующей формы.
- Отзывы: три явно вымышленных примера перед FAQ. Маркировка на уровне секции
  и каждого автора переведена на es/ru/en, оценки подписаны как примеры. Нет
  источника Google, проверенных клиентов или review structured data.
- Общий флаг demoReviewsEnabled и полнота переводов управляют секцией и меню.
  Перед реальным выпуском демо отключить либо заменить проверенными отзывами
  по отдельному согласованию. Компонент по умолчанию скрыт без demo=true.
- Используются прежние иллюстрации и локальные шрифты. Новых зависимостей,
  внешнего загрузчика иконок или отдельного клиентского UI-фреймворка нет.

DESIGN.md фиксирует согласованные геометрию, типографику, роли текста и состояния.
Исходные PDF и сторонние docs/design-references/ не изменены. Исторические отчёты
не считаются проверкой новой реализации.

## Проверки

Финальный npm run verify завершён успешно: ESLint, Prettier, Astro/TypeScript
(52 файла, 0 ошибок/предупреждений/подсказок), production build и 33 теста.
Собраны 4 статические страницы и 177 оптимизированных вариантов изображений.

В браузере проверялась production-сборка через локальный QA-сервер, отдельно от dev:

- es/ru/en на 320/375/390/699/700/768/1200/1440 px: 24 сценария без горизонтального переполнения.
- Текст 200% через QA CSS на 320/375/768/1440 px: ещё 12 сценариев без переполнения.
  Это моделирование увеличенных шрифтов, не системный zoom.
- Все восемь услуг на каждом языке активированы Enter/Space: один выбранный пункт,
  верные фото/подпись/описание, фокус сохраняется. Стадия дренажа сохраняется после
  выбора другой услуги и перехода на мобильную ширину.
- HTML без script: плитки скрыты, первое раскрытие открыто; дренаж раскрывается
  клавиатурой, обе фотографии доступны, неработающие переключатели стадий скрыты.
- Шесть направлений переключения es/ru/en сохраняют #opiniones. Заголовок по якорю
  находится ниже липкого Header. В консоли проверенной страницы нет ошибок/предупреждений.
- Фактическая композиция просмотрена на 375/768/1440 px. Исправлено переполнение
  фото Transformation на планшете; в узких плитках иконка расположена над текстом.

Локальные доказательства: [итоговая матрица](../.local-tools/editorial-update/final-responsive.json),
[клавиатура](../.local-tools/editorial-update/functional.json),
[без JS / увеличенный текст](../.local-tools/editorial-update/fallback-large.json),
[языки](../.local-tools/editorial-update/languages.json).
Снимки: [375 px](../.local-tools/editorial-update/ru-375.png),
[1440 px](../.local-tools/editorial-update/ru-1440.png),
[плитки 768 px после последней правки](../.local-tools/editorial-update/services-tablet-final.png),
[отзывы](../.local-tools/editorial-update/reviews-final.png).
Артефакты .local-tools не входят в сборку и не публикуются.

## Ограничения

Реальные название, WhatsApp, юридические тексты и сервис формы не подтверждены.
Номер не придуман, WhatsApp CTA отключены без служебных подписей; noindex сохранён.
Реальные About и портфолио скрыты до допуска материалов. Демонстрационные отзывы
не подтверждают опыт компании. Получение обращения, скринридер и полевые метрики
не проверены в рамках переноса макета. Commit, push и deploy репозитория не выполнены.

## Изменённые файлы

Список относительно снимка файлов перед текущей задачей. Репозиторий пока без исходного коммита, поэтому Git diff не показывает эти изменения.

Новые:

- [docs/editorial-implementation.md](editorial-implementation.md)
- [src/components/EditorialImage.astro](../src/components/EditorialImage.astro)
- `src/components/PhotoRail.astro` (исторический компонент)
- [src/components/ReviewsSection.astro](../src/components/ReviewsSection.astro)
- [src/components/ServiceIcon.astro](../src/components/ServiceIcon.astro)
- [src/components/TransformationSection.astro](../src/components/TransformationSection.astro)
- [tests/editorial.test.mjs](../tests/editorial.test.mjs)

Обновлённые:

- [AGENTS.md](../AGENTS.md)
- [ARCHITECTURE.md](../ARCHITECTURE.md)
- [CONTENT.md](../CONTENT.md)
- [CONTENT_ASSETS_CHECKLIST.md](../CONTENT_ASSETS_CHECKLIST.md)
- [DESIGN.md](../DESIGN.md)
- [LOCALIZATION.md](../LOCALIZATION.md)
- [PROJECT_BRIEF.md](../PROJECT_BRIEF.md)
- [README.md](../README.md)
- [REQUIREMENTS.md](../REQUIREMENTS.md)
- [ROADMAP.md](../ROADMAP.md)
- [SITEMAP.md](../SITEMAP.md)
- [TECH_STACK.md](../TECH_STACK.md)
- [USER_FLOWS.md](../USER_FLOWS.md)
- [docs/valencia-implementation.md](valencia-implementation.md)
- [src/components/Card.astro](../src/components/Card.astro)
- [src/components/ContactSection.astro](../src/components/ContactSection.astro)
- [src/components/FaqSection.astro](../src/components/FaqSection.astro)
- [src/components/HeroSection.astro](../src/components/HeroSection.astro)
- [src/components/PricingSection.astro](../src/components/PricingSection.astro)
- [src/components/SectionHeading.astro](../src/components/SectionHeading.astro)
- [src/components/ServiceAreaSection.astro](../src/components/ServiceAreaSection.astro)
- [src/components/ServicesSection.astro](../src/components/ServicesSection.astro)
- [src/components/WorkProcessSection.astro](../src/components/WorkProcessSection.astro)
- [src/data/locales/en.ts](../src/data/locales/en.ts)
- [src/data/locales/es.ts](../src/data/locales/es.ts)
- [src/data/locales/ru.ts](../src/data/locales/ru.ts)
- [src/data/site.ts](../src/data/site.ts)
- [src/data/types.ts](../src/data/types.ts)
- [src/pages/[lang]/index.astro](../src/pages/[lang]/index.astro)
- [src/scripts/services.ts](../src/scripts/services.ts)
- [src/styles/global.css](../src/styles/global.css)
- [src/styles/tokens.css](../src/styles/tokens.css)
- [tests/browser-preview.mjs](../tests/browser-preview.mjs)
- [tests/sections-fixtures/pages/[scenario].astro](../tests/sections-fixtures/pages/[scenario].astro)
- [tests/sections.test.mjs](../tests/sections.test.mjs)

Зависимости, конфигурация сборки, исходные фото, PDF и оригиналы дизайн-референсов не изменены.
