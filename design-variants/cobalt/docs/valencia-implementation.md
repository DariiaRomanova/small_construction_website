# Обновление Valencia · 16 ноября 2026 года

Исторический отчёт до объединённого фотомакета. Текущая реализация и проверки — [обновление](editorial-implementation.md).

Перенос утверждённого пользователем макета valencia-pricing-proposal.html: сохранены
текущая палитра и градиент «Мягкая подсветка», обновлены тексты и фотографии.
Корневой DESIGN.md определяет окончательные правила. Исходные сторонние референсы
и исторические PDF не изменены.

- Валенсия указана в Hero, зоне выезда и метаданных. Уточнение покрытия по участку
  сохраняется; выезд по всей провинции не обещается.
- На es/ru/en перенесены предложение через пользу для участка, восемь описаний
  услуг, три шага с оценкой и осмотром при необходимости, пять FAQ. Строительство
  бетонных колодцев подтверждено. Неподтверждённых цен, гарантий и сроков нет.
- LanguageSwitcher использует обычные ссылки Es · Ru · En: #626262, текущая/hover
  #404040, подчёркивание и aria-current. Меню остаётся #111111.
- PricingSection после Services выводит те же serviceIds и названия. Восемь
  значений — Por confirmar / Требует уточнения / To be confirmed. Названия чёрные
  #111111, пометки серые. Якорь #precios есть в навигации, ссылка ведёт к контакту.
- Новый Hero светлее. Scrim 72% ограничен зоной текста, справа сходит до нуля.
  На телефоне кадр предшествует тексту. Astro формирует мобильные кропы из нового
  исходника без увеличения доступного разрешения.
- ServiceMedia содержит готовые Astro Picture. Для дренажа по умолчанию показан
  результат; кнопки Монтаж / Результат локализованы, имеют aria-pressed и сохраняют
  фокус. Состояние синхронизировано между общим и мобильным кадром. Без JS оба
  изображения доступны внутри нативного раскрытия с подписями.
- Расчистка показывает один сопоставимый кадр до/после с переводимыми подписями.
  Эти изображения иллюстрируют услуги и не включены в портфолио реальных объектов.

Новые основные файлы: PricingSection.astro, ServiceMedia.astro; изменены общие
слова, навигация, site.ts, service-images.ts, tokens.css, HeroSection,
ServicesSection, ServiceAreaSection и services.ts. Происхождение исходников —
[изображения](../src/assets/images/README.md). Архитектура и стек сохранены,
зависимости не добавлены. Тесты покрывают таблицу без вымышленных сумм, статические
стадии и подписи, порядок языков и обновлённые медиа Hero.

## Проверки

- `npm run verify`: ESLint, Prettier, Astro/TypeScript (47 файлов, без ошибок,
  предупреждений и подсказок), production build и 32 успешных теста.
- Production-сборка на локальном QA-сервере: es/ru/en ×
  320/375/390/699/700/768/1200/1440 px — 24 сочетания без горизонтального
  переполнения. Проверены порядок Es · Ru · En, восемь цен и цвет названий #111111.
- На всех языках проверены Enter для раскрытия дренажа и кнопки стадии,
  aria-pressed, сохранение фокуса, одно открытое описание, перевод подписей
  до/после. Стадия сохраняется при закрытии/открытии и смене ширины.
- Якорь цен переводит фокус на pricing-title, заголовок находится ниже шапки.
  Все шесть переходов между языками сохраняют #precios и правильный lang.
- Без JS на 375 и 1440 px доступны оба кадра дренажа с подписями на трёх языках;
  неработающие кнопки стадий скрыты, нативные раскрытия и таблица остаются доступны.
  Шапка без JS находится в потоке согласно существующему контракту.
- Увеличение CSS-текста до 200%: es/ru/en × 320/375/768/1440 px, 12 сочетаний
  без горизонтального переполнения. Это моделирование через локальный QA-сервер,
  а не системный zoom браузера. Console errors не обнаружены.
- Нижняя граница контраста белого текста под равномерным 72% scrim — 7,55:1
  даже на исходном белом пикселе. Светлая правая часть находится вне текстовой зоны.
  Для нового изображения или изменения сетки расчёт надо повторить.

Скриншоты и JSON наблюдений сохранены в игнорируемой
`.local-tools/valencia-update/`: es-hero-1440.png, es-hero-375.png,
drainage-desktop.png, drainage-mobile.png, es-prices-1440.png,
ru-prices-375.png, clearing-desktop.png, responsive-checks.json, progressive-and-large-text.json,
functional-browser-checks.json, language-and-nojs.json. Визуально сопоставлены
фактические Header/Hero, Services с дренажом и расчисткой, цены и переводы с
утверждённым макетом. Отдельный аудит скринридером и Lighthouse не выполнялся.

## Ограничения

Не подтверждены рабочее наименование, номер, языки фактического ответа, юридические
тексты и сервис формы. Основные WhatsApp CTA нативно отключены без служебных
подписей, noindex сохраняется. Реальная галерея и About скрыты. Контроль получения
сообщения и заявки, целевой хостинг и полевые метрики относятся к выпуску.
Commit, push и deploy не выполнялись.

## Изменённые файлы

Список относительно SHA-256 снимка исходных документов, src, tests, public и docs
перед этой задачей. У репозитория пока нет начального коммита, поэтому Git diff
не отражает состав правки. Конфигурация и зависимости не менялись.

Изменены:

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
- [docs/sections-implementation.md](../docs/sections-implementation.md)
- [docs/services-implementation.md](../docs/services-implementation.md)
- [src/assets/images/README.md](../src/assets/images/README.md)
- [src/components/HeroSection.astro](../src/components/HeroSection.astro)
- [src/components/LanguageSwitcher.astro](../src/components/LanguageSwitcher.astro)
- [src/components/ServiceAreaSection.astro](../src/components/ServiceAreaSection.astro)
- [src/components/ServicesSection.astro](../src/components/ServicesSection.astro)
- [src/data/locales/en.ts](../src/data/locales/en.ts)
- [src/data/locales/es.ts](../src/data/locales/es.ts)
- [src/data/locales/ru.ts](../src/data/locales/ru.ts)
- [src/data/service-images.ts](../src/data/service-images.ts)
- [src/data/site.ts](../src/data/site.ts)
- [src/data/types.ts](../src/data/types.ts)
- [src/pages/[lang]/index.astro](../src/pages/[lang]/index.astro)
- [src/scripts/services.ts](../src/scripts/services.ts)
- [src/styles/tokens.css](../src/styles/tokens.css)
- [tests/header-fixtures/pages/[lang].astro](../tests/header-fixtures/pages/[lang].astro)
- [tests/header.test.mjs](../tests/header.test.mjs)
- [tests/hero.test.mjs](../tests/hero.test.mjs)
- [tests/sections-fixtures/pages/[scenario].astro](../tests/sections-fixtures/pages/[scenario].astro)
- [tests/sections.test.mjs](../tests/sections.test.mjs)
- [tests/smoke.test.mjs](../tests/smoke.test.mjs)

Добавлены:

- [docs/valencia-implementation.md](../docs/valencia-implementation.md)
- [src/assets/images/hero-valencia.png](../src/assets/images/hero-valencia.png)
- [src/assets/images/service-clearing-comparison.png](../src/assets/images/service-clearing-comparison.png)
- [src/assets/images/service-drainage-result.png](../src/assets/images/service-drainage-result.png)
- [src/assets/images/service-fence-modern.png](../src/assets/images/service-fence-modern.png)
- [src/assets/images/valencia-illustrations.sources.json](../src/assets/images/valencia-illustrations.sources.json)
- [src/components/PricingSection.astro](../src/components/PricingSection.astro)
- [src/components/ServiceMedia.astro](../src/components/ServiceMedia.astro)
- [tests/pricing.test.mjs](../tests/pricing.test.mjs)
