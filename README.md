# SmallConstructionWebsite

A multilingual website for a construction company in Valencia, Spain. The repository contains eight designs in five runnable Astro projects. Each design is available in Spanish, Russian and English.

## Run a design locally

Use Node.js 24.22.1 and npm 10 or later. Open a terminal in the project folder listed below, then run:

```sh
npm ci
npm run dev
```

| Design                               | Project folder               | Local preview               |
| ------------------------------------ | ---------------------------- | --------------------------- |
| Photo Journal                        | `.` (repository root)        | <http://127.0.0.1:4321/es/> |
| Terracotta                           | `design-variants/terracotta` | <http://127.0.0.1:4323/es/> |
| Graphite & Amber                     | `design-variants/graphite`   | <http://127.0.0.1:4324/es/> |
| Cobalt                               | `design-variants/cobalt`     | <http://127.0.0.1:4325/es/> |
| Almanaque, Plano, Horizonte, Azulejo | `design-variants/concepts`   | <http://127.0.0.1:4330/>    |

The first four designs each have their own development server. To view several at once, run each project in its own terminal. The last four share a preview page where you can choose a language and compare two designs side by side. Press Ctrl+C in a terminal to stop its server.

The [developer handoff](HANDOFF.md) covers the first four designs. The [concepts guide](design-variants/concepts/README.md) covers the other four. Run `npm run verify` from the folder of the project you want to check.

## Photo Journal

The root project uses Astro, strict TypeScript, static page generation and plain CSS. Spanish (`/es/`), Russian (`/ru/`) and English (`/en/`) share the same components. The root page provides a static fallback to `/es/`. The language switcher stays visible in the header. See the [localization requirements](LOCALIZATION.md).

- **Header and hero.** On phones, the sticky header fits the company name, **Es · Ru · En** and a menu button on one row. From 768 px, section links appear inline. On page load, the header slides in from above, the hero and its photo slide in from the left, and the headline fades in letter by letter.
- **Services and pricing.** Eight photo cards combine the service catalog and pricing. Selecting a card opens a dialog with a photo, a description and the details needed for an estimate. Sample price ranges are reserved for the `noindex` preview. The heading, introduction and individual cards enter from alternating sides as they come into view. See the [catalog requirements](ROADMAP.md#r30-объединить-услуги-и-цены-в-фотокаталог).
- **Contact actions.** WhatsApp actions align to the right, including the link below the work process. The confirmation dialog opens near the selected action. A floating WhatsApp button sits in the lower-right corner, pulses every five seconds and measures 112 × 112 px on larger screens. Sections animate again after fully leaving the viewport. See the [design specification](DESIGN.md) and [responsive behavior](ROADMAP.md#r34-компактная-шапка-анимации-каталога-и-размер-whatsapp).
- **Rest of the page.** The site includes the service area, work process, reviews, FAQ, contact section and footer. An optional gallery can appear between the process and reviews. Demonstration reviews are labeled. An About section, contact form and privacy template are conditional. A working form service and approved publication materials are still required.

### Implementation records

| Record                                                               | What it covers                                                                                                       |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [Editorial implementation](docs/editorial-implementation.md)         | The combined Photo Journal design, service selection tiles and labeled demonstration reviews in all three languages. |
| [Valencia update, November 16](docs/valencia-implementation.md)      | Local copy, a lighter hero, service imagery, gray language links and the earlier pricing section without amounts.    |
| [Page sections](docs/sections-implementation.md)                     | Implemented sections, affected files, checks and release limitations.                                                |
| [Interactive services, November 15](docs/services-implementation.md) | The earlier service selector that changed the image and expanded one description at a time.                          |

The [architecture](ARCHITECTURE.md) describes the intended organization of components, content, styles, forms and tests. The [roadmap](ROADMAP.md) tracks implementation and acceptance. The dated records below describe the versions tested at the time. Consult [DESIGN.md](DESIGN.md) for the current visual rules.

## Environment

The supported Node.js line is 24 LTS, starting at 24.15.0. The tested version is pinned in `.node-version`. Package versions are recorded in `package.json` and `package-lock.json`. By default, the root development server listens on the loopback address at <http://127.0.0.1:4321/>.

On the original Windows workstation, npm was installed locally under the ignored `.local-tools/npm/` directory. If that local setup is present, the following commands make it available in the current PowerShell session. A standard Node.js and npm installation can use the commands above directly.

```powershell
$env:Path = "$PWD\.local-tools\bin;$env:Path"
npm.cmd run dev
```

Local development requires no environment variables. `.env.example` documents the configuration, and Git ignores local `.env` files. The production domain and form service still need configuration. Values prefixed with `PUBLIC_` are visible to visitors. Keep credentials server-side.

## Commands

Run these commands from the **root project**. Each variant defines its own scripts in its `package.json`.

| Command                | Purpose                                                                        |
| ---------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`          | Start the development server with live updates.                                |
| `npm run check`        | Run Astro diagnostics and strict TypeScript checks.                            |
| `npm run build`        | Check types and build the production site in `dist/`.                          |
| `npm run preview`      | Serve the existing production build locally.                                   |
| `npm run lint`         | Lint JavaScript, TypeScript and Astro files. Warnings fail the check.          |
| `npm run lint:fix`     | Apply automatic ESLint fixes.                                                  |
| `npm run format`       | Format project files, including Astro components, with Prettier.               |
| `npm run format:check` | Check formatting without writing files.                                        |
| `npm test`             | Build the site and run smoke and component tests with the Node.js test runner. |
| `npm run verify`       | Run linting, formatting checks, the type-checked production build and tests.   |

Smoke tests start a production preview on an available local port and stop it afterward. Stop any separately running `npm run preview` for that project before running `npm run verify`. The development server can stay open.

The tests cover all three language routes, the root fallback, a 404 for an unknown language, one main landmark and primary heading per page, header and language links, CTA states, images, local scripts and WOFF2 fonts. They check that source documents and test pages are inaccessible over HTTP. Isolated builds exercise the hero and header with test sections and a synthetic contact number. Additional checks cover translation completeness, invalid WhatsApp numbers and the SHA-256 hashes of the design references.

Formatting excludes the approved root specifications and original third-party design documents. ESLint treats reference Markdown as documentation. The root project overrides transitive `minimatch` 10.x with version 11.0.1 for the ESLint and TypeScript tooling. Review the override when the parent packages adopt a fixed version and run `npm run verify` before removing it. See the [security advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249).

## Project structure

```text
design-variants/         Alternative designs and the four-concept preview
docs/design-references/  Original Apple, SpaceX and Airbnb references and source records
public/fonts/            Local Noto Sans font files, license and sources
src/assets/images/       Hero images, replaceable service illustrations and source records
src/components/          Shared sections, UI components, form and privacy components
src/data/                Types, shared data and es/ru/en dictionaries
src/layouts/             Base HTML document
src/pages/               Language routes and root fallback
src/scripts/             Navigation, FAQ, form and language-switching behavior
src/styles/              Design tokens, font definitions and shared styles
tests/                   Smoke, content, contact and component tests
```

Git excludes generated directories such as `dist/`, `.astro/` and `node_modules/`, along with local tools. The production build keeps root documentation and `docs/` outside the public assets.

## Design and release requirements

Start with the [project brief](PROJECT_BRIEF.md), [requirements](REQUIREMENTS.md), [technology stack](TECH_STACK.md) and [design specification](DESIGN.md). The [site map](SITEMAP.md), [user flows](USER_FLOWS.md) and [content guide](CONTENT.md) describe the page structure and copy. The approved visual direction D is recorded in `VISUAL_CONCEPT_D.pdf`.

The [design reference directory](docs/design-references/README.md) lists the original Apple, SpaceX and Airbnb documents, source URLs, repository commit and checksums. These are visual references. Project decisions follow the root design specification.

The hero uses local Noto Sans in weights 400 and 700, with Latin, extended Latin and Cyrillic subsets. Each page sets its HTML language. Website translations are available in all three languages. The company still needs to confirm which languages it can support in customer conversations. See the [font sources and license](public/fonts/README.md).

One Astro template generates the three language versions using dictionaries in `src/data/locales/` and shared settings in `src/data/site.ts`. Before public release, confirm the company name, contact details, form service, translated form notices and publication materials. Configure self-referencing canonical URLs, reciprocal `hreflang` links and the hosting-level HTTP redirect from `/` to `/es/` once the domain is confirmed. The local static fallback and unknown-language 404 have been tested. The hosting redirect still requires verification.

Preview pages use `noindex, nofollow`. Review the [content and asset checklist](CONTENT_ASSETS_CHECKLIST.md) and release criteria before enabling indexing. `npm run preview` is for local inspection.

<a id="реализация-hero--13-ноября-2026"></a>

## Hero implementation · November 13, 2026

The original shared hero placed desktop text within the darkened 54% of the photo. At widths of 768 px and above, the heading, copy and CTA overlaid the image. Minimum height was 440 px on tablets and 520 px from 1200 px, expanding for longer translations. On phones, a 375:235 photo preceded the text and a full-width CTA.

The original 1440 × 520 panorama and 375 × 235 mobile crop were extracted from the approved concept D PDF as JPEGs without re-encoding or upscaling. The panorama already included darkening. Localized alt text described the scene. The [image source record](src/assets/images/README.md) documents provenance, hashes and resolution limits.

Astro’s `getImage` prepared AVIF, WebP and JPEG sources for one `picture` with one eagerly loaded, high-priority `img`. When `mobileSrc` was absent, the wide image supplied the mobile crop. Output sizes respected the crop’s native resolution. Tablet `sizes` accounted for the cover scaling needed for a 440 px frame.

To replace the photo, update `heroImage.src` and `mobileSrc` in `site.ts` and the three alt texts. An empty alt for a configured image fails the build. With `heroImage` set to `null`, `showHeroPlaceholder` selects an explicit placeholder (`true`) or text-only mode (`false`). At this milestone, `whatsappNumber` was `null` and the CTA was disabled without an availability caption. The shared WhatsApp helper accepted a confirmed international number in digits. Tests exercised the active state with a synthetic number.

### Checks recorded at this milestone

- `npm run verify` passed with 20 tests, including five hero states in each language. An isolated fixture build covered a configured image, a panorama-derived mobile crop, a placeholder, text-only mode and an active CTA. Tests checked the encoded 375 × 235 JPEG and fetched images over HTTP. Fixture output stayed in `.local-tools/hero-tests/`.
- For the original panorama and its 82% scrim, the calculated minimum white-text contrast in the uniformly darkened area was 13.55:1. The calculated lower bound over a white base was 10.94:1. These figures apply to that treatment.
- Browser checks covered all three languages at 320, 375, 390, 768, 1199, 1200 and 1440 px. Twelve further checks used doubled CSS text sizes and line heights at 320, 375, 768 and 1440 px. Screenshots were stored locally in `.local-tools/hero-photo/`. Higher-resolution source photos, a real WhatsApp conversation, screen-reader behavior and Lighthouse/Core Web Vitals remained unverified.

### Tablet overlay correction

The initial CSS placed text below the image at 768–1199 px, including the reported 1042 px viewport. The fix restored the overlay from 768 px and kept the phone layout through 767 px. Browser checks covered all three languages at 320, 375, 390, 767, 768, 1042, 1199, 1200 and 1440 px. Twelve additional doubled-text checks at 375, 768, 1042 and 1440 px covered contrast placement, overflow and collisions. The original styles were restored and verified by SHA-256 after testing.

### Text and captions

The image-production caption, its data fields and styles were removed. Section 9 of [DESIGN.md](DESIGN.md) records the caption and alt-text rules. The primary dark text token became `#111111` and secondary text `#242424`. The contrast table was updated. Verification passed with 20 tests, and browser checks covered the three languages at 320, 375, 767, 768, 1042 and 1440 px.

### Hero milestone files

- Components: [HeroSection.astro](src/components/HeroSection.astro), [Container.astro](src/components/Container.astro), [Button.astro](src/components/Button.astro), [WhatsAppLink.astro](src/components/WhatsAppLink.astro).
- Data: [types.ts](src/data/types.ts), [site.ts](src/data/site.ts), [whatsapp.ts](src/data/whatsapp.ts), [locales/index.ts](src/data/locales/index.ts), [es.ts](src/data/locales/es.ts), [ru.ts](src/data/locales/ru.ts), [en.ts](src/data/locales/en.ts).
- Styles: [tokens.css](src/styles/tokens.css), [fonts.css](src/styles/fonts.css), [global.css](src/styles/global.css).
- Images: [panorama](src/assets/images/hero-concept-desktop.jpg), [mobile crop](src/assets/images/hero-concept-mobile.jpg), [source](src/assets/images/README.md).
- Routes and layout: [BaseLayout.astro](src/layouts/BaseLayout.astro), [index.astro](src/pages/index.astro), [localized index.astro](src/pages/[lang]/index.astro), [astro.config.mjs](astro.config.mjs).
- Fonts: [latin](public/fonts/noto-sans-latin.woff2), [latin-ext](public/fonts/noto-sans-latin-ext.woff2), [cyrillic](public/fonts/noto-sans-cyrillic.woff2), [OFL.txt](public/fonts/OFL.txt), [sources.json](public/fonts/sources.json), [font README](public/fonts/README.md).
- Tests and configuration: [smoke.test.mjs](tests/smoke.test.mjs), [content.test.mjs](tests/content.test.mjs), [hero.test.mjs](tests/hero.test.mjs), [fixtures](tests/fixtures/pages/[scenario].astro), [tsconfig.json](tsconfig.json), [package.json](package.json).
- Documentation: [README.md](README.md), [DESIGN.md](DESIGN.md), [ARCHITECTURE.md](ARCHITECTURE.md), [LOCALIZATION.md](LOCALIZATION.md), [ROADMAP.md](ROADMAP.md), [CONTENT_ASSETS_CHECKLIST.md](CONTENT_ASSETS_CHECKLIST.md).

The audit fixes updated the hero, WhatsApp link, data types, dictionaries, image handling and tests. The package lockfile and dependency set stayed the same.

## Initial setup verification · November 13, 2026

The following results were recorded for the original single-language scaffold using Node.js 24.22.1 and npm 12.2.2:

- `npm run verify` passed linting and formatting, reported zero Astro or TypeScript diagnostics, built one static page and passed both smoke tests.
- `npm audit` reported zero vulnerabilities after the `minimatch` update.
- The development server returned HTTP 200 and the expected HTML at `http://127.0.0.1:4321/`. It was stopped after the check.
- SHA-256 hashes for all three downloaded design references matched the source manifest.

Local HTTP checks required loopback access. The repository was initialized on `main`. Visual acceptance and performance testing were deferred until page content was available.

## Initial header · November 13, 2026

The first shared header appeared in `BaseLayout` before the page’s single `main`. It contained a skip link, company name, navigation, a persistent language switcher and the shared WhatsApp action. It used the existing surface and divider tokens, Noto Sans and the standard container, and stayed in normal document flow.

Below 1200 px, languages occupied a second row. When navigation items existed, a button disclosed the links and contact action. With JavaScript disabled, the links remained visible. The script synchronized `aria-expanded` and the accessible label, closed the menu on Escape, restored focus and focused the target heading after anchor navigation. It preserved focus across breakpoints and respected reduced motion for the 200 ms transition.

Language links used `lang` and `hreflang`. The current language used an underline, font weight and `aria-current`. A small local script preserved the current anchor, including when opening a link in a new tab. Language selection required no cookies, browser storage or automatic detection. The header originally showed the placeholder company name. It rendered navigation for entries in `publishedNavigationSections` and shared the hero contact setting. Active contact links had distinct, accessible external-link descriptions. Disabled actions had no availability message.

**Recorded checks.** Verification built four pages and passed 22 tests. Browser checks covered three languages at nine widths from 320 to 1440 px. The isolated menu fixture covered seven widths, keyboard opening and closing, focus return and heading focus. All six language changes preserved `#inicio`, and the skip link focused `main`. Script-free HTML copies and doubled CSS text were checked at 320, 375, 768 and 1440 px. Fixture output stayed outside the app build. Local results were stored in `.local-tools/header-review/`.

**Files involved.** The milestone added `SiteHeader.astro`, `SiteNavigation.astro`, `LanguageSwitcher.astro`, `menu.ts`, `language-switcher.ts` and header tests and fixtures. It updated the button and WhatsApp components, base layout, site data and dictionaries, style tokens, global styles, content, hero and smoke tests, TypeScript configuration and project documentation.

**Outstanding at the time.** Final company details, a real chat, the form, privacy content and checks with a screen reader, system zoom, reduced motion, a physical pointer and Lighthouse were still pending.

## Sticky header update · November 15, 2026

The approved revision placed the name on the left, section links in the center and closely grouped **Es · Ru · En** links on the right from 700 px. Below that breakpoint, section links stayed visible on a second row. Language targets were at least 44 × 44 px with no extra gap. The menu disclosure and header WhatsApp action were removed at this stage. The later compact mobile layout is described at the top of this README.

A `ResizeObserver` tracked header height after wrapping or resizing. Anchor scroll offset equaled header height plus 16 px. Anchor navigation focused the target heading, and keyboard order followed the visual layout. Without JavaScript, the header stayed in document flow and the links remained visible. Language links kept their full accessible names, equivalent page destinations and protection for unsaved form input.

**Recorded checks.** Verification passed 29 tests. Browser checks covered all three languages at 320, 375, 390, 699, 700, 768 and 1440 px. They exercised sticky positioning, direct entry at `#zona-de-trabajo`, service anchors, mobile tab order, focus after resizing and the skip link. All six language transitions preserved `#servicios` and showed the heading below the header. Script-free production HTML was checked in three languages at 375 px. Twelve doubled-text checks covered 320, 375, 768 and 1440 px. Canceling a language change preserved form input and restored focus. The privacy fixture verified the equivalent Spanish-to-Russian route. Screenshots and measurements were stored in `.local-tools/header-redesign/`.

**Files involved.** Header, navigation, language switcher and layout components changed. `src/scripts/header.ts` replaced `src/scripts/menu.ts`. Updates covered tokens, global styles, translated labels, header tests, fixtures, smoke tests, the browser preview utility and related project specifications. Script-free test copies stayed outside the application build.

**Release limitations at this milestone.** The final company name could affect wrapping. Live contact details, approved privacy text and the form service were outstanding. System zoom, reduced motion, physical pointer hover, screen readers and Lighthouse/Core Web Vitals still needed verification. The preview retained `noindex`.
