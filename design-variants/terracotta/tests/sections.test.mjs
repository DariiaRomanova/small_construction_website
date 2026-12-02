import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { build } from 'astro';
import { es } from '../src/data/locales/es.ts';
import { ru } from '../src/data/locales/ru.ts';
import { en } from '../src/data/locales/en.ts';
import { serviceIds } from '../src/data/services.ts';

test('all sections share a complete translation structure and service order', () => {
  function shape(value) {
    if (Array.isArray(value)) return value.map(shape);
    if (typeof value === 'object')
      return Object.fromEntries(
        Object.entries(value).map(([key, entry]) => [key, shape(entry)]),
      );
    assert.equal(typeof value, 'string');
    assert.ok(value.trim());
    return 'string';
  }
  for (const dictionary of [es, ru, en]) {
    assert.deepEqual(shape(dictionary.sections), shape(es.sections));
    assert.deepEqual(Object.keys(dictionary.sections.services.items), [
      ...serviceIds,
    ]);
    assert.equal(dictionary.sections.process.steps.length, 3);
  }
});

test(
  'sections render semantic populated states and omit unavailable optional sections',
  { timeout: 120000 },
  async () => {
    const root = new URL('../', import.meta.url);
    const output = new URL('.local-tools/sections-tests/output/', root);
    await build({
      root,
      configFile: false,
      srcDir: fileURLToPath(new URL('tests/sections-fixtures/', root)),
      outDir: fileURLToPath(output),
      cacheDir: fileURLToPath(
        new URL('.local-tools/sections-tests/cache/', root),
      ),
      logLevel: 'silent',
      output: 'static',
      trailingSlash: 'always',
      build: { inlineStylesheets: 'never' },
      vite: { build: { assetsInlineLimit: 0 } },
      devToolbar: { enabled: false },
    });
    for (const [lang, dictionary] of Object.entries({ es, ru, en })) {
      const full = await readFile(
        new URL(`${lang}-full/index.html`, output),
        'utf8',
      );
      for (const id of [
        'servicios',
        'precios',
        'zona-de-trabajo',
        'empresa',
        'como-trabajamos',
        'trabajos',
        'preguntas-frecuentes',
        'contacto',
        'pie',
      ])
        assert.ok(full.includes(`id="${id}"`));
      const gallery = full.match(
        /<section[^>]+id="trabajos"[\s\S]*?<\/section>/,
      )?.[0];
      const faq = full.match(
        /<section[^>]+id="preguntas-frecuentes"[\s\S]*?<\/section>/,
      )?.[0];
      assert.equal((gallery.match(/<figcaption[\s>]/g) ?? []).length, 3);
      assert.equal(
        (faq.match(/<details[\s>]/g) ?? []).length,
        dictionary.sections.faq.items.length,
      );
      for (const item of Object.values(dictionary.sections.services.items))
        assert.ok(full.includes(item.title));
      const form = full.match(/<form[\s\S]*?<\/form>/)?.[0];
      assert.ok(form);
      assert.match(form, /method="post"/);
      assert.match(form, new RegExp(`name="locale" value="${lang}"`));
      assert.match(form, /type="submit"/);
      assert.match(form, /role="status"/);
      assert.match(form, /href="\/(?:es|ru|en)\/privacy\/"/);
      assert.equal((form.match(/type="checkbox"/g) ?? []).length, 9);
      const dialog = full.match(
        /<dialog[^>]*data-whatsapp-dialog[^>]*>[\s\S]*?<\/dialog>/,
      )?.[0];
      assert.ok(dialog);
      assert.match(dialog, /href="https:\/\/wa\.me\/12345678901"/);
      assert.doesNotMatch(dialog, /data-whatsapp-contact/);
      for (const field of [
        'municipality',
        'services',
        'description',
        'contact',
      ])
        assert.match(form, new RegExp(`id="${field}-error"`));
      const ids = [...full.matchAll(/\sid="([^"]+)"/g)].map(
        (match) => match[1],
      );
      assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs');
      for (const attribute of [
        'for',
        'aria-describedby',
        'aria-labelledby',
        'aria-controls',
      ]) {
        for (const match of full.matchAll(
          new RegExp(`\\s${attribute}="([^"]+)"`, 'g'),
        ))
          for (const id of match[1].split(' '))
            assert.ok(ids.includes(id), `${attribute}: ${id}`);
      }
      const empty = await readFile(
        new URL(`${lang}-empty/index.html`, output),
        'utf8',
      );
      assert.doesNotMatch(
        empty,
        /id="(?:empresa|trabajos|preguntas-frecuentes)"|<form[\s>]|data-whatsapp-dialog/,
      );
      assert.ok(full.includes(dictionary.sections.services.priceOnRequest));
      assert.doesNotMatch(full, /class="services__price-label|€\d|\d\s*€/);
      const privacy = await readFile(
        new URL(`${lang}-privacy/index.html`, output),
        'utf8',
      );
      assert.match(privacy, /<h1[^>]+id="privacy-title"/);
      for (const target of ['es', 'ru', 'en'])
        assert.ok(
          privacy.includes(
            `href="/${target}/privacy/" lang="${target}" hreflang="${target}"`,
          ),
        );
    }
  },
);

test('services keep eight native disclosures and a single service dialog with matching media', async () => {
  for (const [lang, dictionary] of Object.entries({ es, ru, en })) {
    const html = await readFile(
      new URL(`../dist/${lang}/index.html`, import.meta.url),
      'utf8',
    );
    const services = html.match(
      /<section[^>]+id="servicios"[\s\S]*?<\/section>/,
    )?.[0];
    assert.ok(services);
    assert.deepEqual(
      [...services.matchAll(/<li[^>]*data-enter="(left|right)"/g)].map(
        (card) => card[1],
      ),
      serviceIds.map((_, index) => (index % 2 === 0 ? 'left' : 'right')),
    );
    const entries = [
      ...services.matchAll(
        /<details\b[^>]*data-service="([^"]+)"[^>]*>[\s\S]*?<\/details>/g,
      ),
    ];
    assert.deepEqual(
      entries.map((entry) => entry[1]),
      [...serviceIds],
    );
    const imageSources = new Set();
    for (const [entry, id] of entries) {
      const item = dictionary.sections.services.items[id];
      assert.match(entry, /name="services"/);
      assert.match(entry, /<summary[\s>][\s\S]*?<\/summary>[\s\S]*?<h3[\s>]/);
      assert.ok(entry.includes(item.title));
      assert.ok(entry.includes(item.description));
      assert.ok(entry.includes(item.estimate));
      assert.ok(entry.includes(`alt="${item.imageAlt}"`));
      assert.match(entry, /<picture[\s>]/);
      assert.match(entry, /type="image\/avif"/);
      assert.match(entry, /type="image\/webp"/);
      assert.match(entry, /loading="lazy"/);
      assert.match(entry, /decoding="async"/);
      imageSources.add(entry.match(/<img[^>]*\ssrc="([^"]+)"/)[1]);
    }
    assert.equal(
      imageSources.size,
      serviceIds.length,
      'Every service has its own image',
    );
    assert.match(services, /<dialog[^>]+data-service-dialog/);
    assert.match(services, /data-stage-controls[^>]+hidden/);
    assert.doesNotMatch(services, /<astro-island/);
  }
});

test('main pages keep conditional links and sections in agreement without publishing test content', async () => {
  for (const [lang, dictionary] of Object.entries({ es, ru, en })) {
    const html = await readFile(
      new URL(`../dist/${lang}/index.html`, import.meta.url),
      'utf8',
    );
    for (const id of [
      'servicios',
      'precios',
      'zona-de-trabajo',
      'como-trabajamos',
      'preguntas-frecuentes',
      'contacto',
      'pie',
    ])
      assert.ok(html.includes(`id="${id}"`));
    assert.doesNotMatch(
      html,
      /id="empresa"|id="trabajos"|<form[^>]*method="post"|href="[^"]*privacy\/"|Fixture de prueba|Тестовый пример|Test fixture/,
    );
    const dialog = html.match(
      /<dialog[^>]*data-whatsapp-dialog[^>]*>[\s\S]*?<\/dialog>/,
    )?.[0];
    assert.ok(dialog);
    assert.ok(dialog.includes(dictionary.sections.whatsappDialog.title));
    assert.match(dialog, /<button[^>]*disabled[^>]*>/);
    assert.match(dialog, /href="#contacto"[^>]*data-whatsapp-contact/);
    assert.doesNotMatch(dialog, /https:\/\/wa\.me\//);
    for (const id of ['servicios', 'zona-de-trabajo']) {
      const section = html.match(
        new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?<\\/section>`),
      )?.[0];
      assert.match(section, /data-whatsapp-trigger/);
      assert.match(section, /href="#contacto"/);
    }
    const serviceImage = html.match(
      /<section[^>]+id="servicios"[\s\S]*?<\/section>/,
    )?.[0];
    assert.match(serviceImage, /<img[^>]+loading="lazy"/);
    assert.match(serviceImage, /width="\d+" height="\d+"/);
  }
});
