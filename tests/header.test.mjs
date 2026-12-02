import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { build } from 'astro';
import { es } from '../src/data/locales/es.ts';
import { ru } from '../src/data/locales/ru.ts';
import { en } from '../src/data/locales/en.ts';

test(
  'Header publishes only supplied destinations with accessible controls in every locale',
  { timeout: 120_000 },
  async () => {
    const root = new URL('../', import.meta.url);
    const output = new URL('.local-tools/header-tests/output/', root);
    await build({
      root,
      configFile: false,
      srcDir: fileURLToPath(new URL('tests/header-fixtures/', root)),
      outDir: fileURLToPath(output),
      cacheDir: fileURLToPath(
        new URL('.local-tools/header-tests/cache/', root),
      ),
      logLevel: 'silent',
      output: 'static',
      trailingSlash: 'always',
      build: { inlineStylesheets: 'never' },
      vite: { build: { assetsInlineLimit: 0 } },
      devToolbar: { enabled: false },
    });
    for (const [lang, dictionary] of Object.entries({ es, ru, en })) {
      const html = await readFile(
        new URL(`${lang}/index.html`, output),
        'utf8',
      );
      const header = html.match(/<header[\s\S]*?<\/header>/)[0];
      assert.equal((html.match(/<header[\s>]/g) ?? []).length, 1);
      assert.equal((html.match(/<main[\s>]/g) ?? []).length, 1);
      assert.doesNotMatch(header, /header-contact|wa\.me/);
      const menu = header.match(/<button[^>]*data-menu-toggle[^>]*>/)?.[0];
      assert.ok(menu);
      assert.match(menu, /\shidden(?:\s|>)/);
      assert.match(
        menu,
        /aria-controls="header-navigation" aria-expanded="false"/,
      );
      assert.ok(menu.includes(`aria-label="${dictionary.header.openMenu}"`));
      assert.ok(
        menu.includes(`data-menu-close-label="${dictionary.header.closeMenu}"`),
      );
      const navigation = header.match(
        /<div[^>]*id="header-navigation"[^>]*>/,
      )?.[0];
      assert.ok(navigation);
      assert.doesNotMatch(navigation, /\shidden(?:\s|>)/);
      assert.ok(
        header.includes(`aria-label="${dictionary.header.navigationLabel}"`),
      );
      const languageLinks = [
        ...header.matchAll(
          /<a[^>]+hreflang="([^"]+)"[^>]*>\s*([^<]+?)\s*<\/a>/g,
        ),
      ];
      assert.deepEqual(
        languageLinks.map((match) => [match[1], match[2]]),
        [
          ['es', 'Es'],
          ['ru', 'Ru'],
          ['en', 'En'],
        ],
      );
      for (const [locale, name] of [
        ['ru', 'Русский'],
        ['en', 'English'],
        ['es', 'Español'],
      ])
        assert.match(
          header,
          new RegExp(`hreflang="${locale}" aria-label="${name}"`),
        );
      for (const id of ['servicios', 'zona-de-trabajo', 'como-trabajamos']) {
        assert.ok(header.includes(`href="/${lang}/#${id}"`));
        assert.ok(html.includes(`id="${id}"`));
      }
      assert.doesNotMatch(header, /href="[^"]+#trabajos"/);
      assert.equal((header.match(/aria-current="page"/g) ?? []).length, 1);
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(
        (match) => match[1],
      );
      assert.equal(
        new Set(ids).size,
        ids.length,
        'Unique control and description IDs',
      );
      assert.doesNotMatch(header, /role="menu"|tabindex="[1-9]|<astro-island/);
    }
  },
);
