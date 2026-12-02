# Four landing concepts — Valencia fences & groundwork

One Astro project, four genuinely different creative directions, three languages each (`es`, `ru`, `en`).
Facts, services, demo prices, reviews, FAQ and WhatsApp rules come from the same data layer as the
original site (`src/data/`); only layout, typography, imagery treatment and interaction differ.

| Concept   | Direction                                                                              | URL (dev)        |
| --------- | -------------------------------------------------------------------------------------- | ---------------- |
| Almanaque | Editorial field almanac — serif, paper, hairlines, table-of-contents services          | `/almanaque/es/` |
| Plano     | Technical blueprint — § rail, spec cards, annotated hero, estimator                    | `/plano/es/`     |
| Horizonte | Cinematic golden hour — full-bleed chapters, filmstrip, before/after, stacking stills  | `/horizonte/es/` |
| Azulejo   | Mediterranean ceramic, chat-first — chat mock hero, 4-tap message builder, bento tiles | `/azulejo/es/`   |

The hub at `/` explains each concept (rationale, what is unique, palette, type, trade-offs) and has a
side-by-side comparison view (any two concepts, any language, desktop / mobile width).

## Run

```sh
npm ci
npm run dev      # http://127.0.0.1:4330/
npm run verify   # lint, format, types, build and route tests
npm run build    # astro check + static build to dist/
npm run preview  # http://127.0.0.1:5330/
```

Use Node 24.22.1 and npm 10+ for the full verification toolchain (Astro 6). Fonts are self-hosted via `@fontsource`; all have Cyrillic.

## Layout

```
src/data/            copied from the original project (locales, services, site, whatsapp, types, images)
src/data/concepts.ts hub copy for the four concepts
src/shared/          model.ts (normalised content), Base layout, WhatsApp dialog + script, Img, BeforeAfter
src/concepts/<name>/ Page.astro + <name>.css + copy.ts (concept-only microcopy, ES/RU/EN)
src/pages/           hub (index.astro) and one route per concept: /<concept>/<lang>/
```

## Analysis of the previous four versions

- Strengths: consistent Mediterranean photography, clear trilingual copy, one honest conversion
  (WhatsApp), useful clearing before/after and drainage install/result media, accessibility and
  noindex/demo gating.
- Weaknesses: the four "versions" share one skeleton (same hero, same card grid, same order) with
  different colours; no brand identity; CTA detached from the headline; large square floating button
  covers content; fences not visually prioritised; nothing helps compose the useful first message;
  thin service-area block; duplicated eyebrow.

## Rules kept from the brief

- Demo price ranges and fictional reviews appear only while `sitePreview` / `demoReviewsEnabled` are on,
  and reviews are labelled as demo text. Company name and WhatsApp number are still `null`:
  placeholders show, and the WhatsApp dialog degrades to a "go to contact" link (no fake number).
- The site never sends anything automatically: every CTA opens a confirmation dialog first;
  Plano and Azulejo pass the composed message to `wa.me/<number>?text=` only after confirmation.
- `noindex` on every page. Skip link, focus styles, 44px targets, `prefers-reduced-motion` respected.

[Правила оформления](DESIGN.md) · [Архитектура](ARCHITECTURE.md) · [План](ROADMAP.md) · [Проверки и контрольные снимки](VALIDATION.md)
