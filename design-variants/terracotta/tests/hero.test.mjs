import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { imageMetadata } from 'astro/assets/utils';
import test from 'node:test';
import { build } from 'astro';

const root = new URL('../', import.meta.url);
const output = new URL('.local-tools/hero-tests/output/', root);

test(
  'Hero renders every supported state in all three languages',
  { timeout: 120_000 },
  async (t) => {
    // Isolated build of actual components, without changing application data or dist/.
    await build({
      root,
      configFile: false,
      srcDir: fileURLToPath(new URL('tests/fixtures/', root)),
      outDir: fileURLToPath(output),
      cacheDir: fileURLToPath(new URL('.local-tools/hero-tests/cache/', root)),
      logLevel: 'silent',
      output: 'static',
      trailingSlash: 'always',
      devToolbar: { enabled: false },
    });

    for (const locale of ['es', 'ru', 'en']) {
      for (const state of [
        'image',
        'single-image',
        'placeholder',
        'text',
        'active',
      ]) {
        await t.test(`${locale}: ${state}`, async () => {
          const html = await readFile(
            new URL(`${locale}-${state}/index.html`, output),
            'utf8',
          );
          assert.ok(html.includes(`lang="${locale}"`));
          assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
          assert.equal((html.match(/<main[\s>]/g) ?? []).length, 1);
          assert.doesNotMatch(html, /<astro-island[\s>]/);
          const hero = html.match(
            /<section[^>]+id="inicio"[\s\S]*?<\/section>/,
          )?.[0];
          assert.ok(hero);
          assert.doesNotMatch(hero, /<script[\s>]/);
          assert.doesNotMatch(
            html,
            /WhatsApp (?:no disponible|недоступен|is unavailable)/i,
          );

          if (state === 'active') {
            assert.match(hero, /aria-describedby="hero-contact-hint"/);
            assert.match(html, /<a[^>]+href="https:\/\/wa\.me\/12345678901"/);
            assert.doesNotMatch(hero, /<button[\s>]/);
            assert.match(html, /id="hero-contact-hint"[^>]+sr-only/);
          } else {
            assert.match(html, /<button[^>]+disabled/);
            assert.doesNotMatch(html, /https:\/\/wa\.me\//);
            assert.doesNotMatch(
              html,
              /(?:id|aria-describedby)="(?:hero|header)-contact-hint"/,
            );
          }

          if (
            state === 'image' ||
            state === 'single-image' ||
            state === 'active'
          ) {
            assert.equal((html.match(/<img[\s>]/g) ?? []).length, 1);
            assert.match(html, /<img[^>]+alt="[^"]+"/);
            assert.match(
              html,
              /<img[^>]+loading="eager"[^>]+fetchpriority="high"/,
            );
            assert.doesNotMatch(
              html,
              /<figcaption[\s>]|hero__illustration-note/i,
            );
            assert.doesNotMatch(html, /class="hero__placeholder/);
            const mobileSources = (html.match(/<source[^>]+>/g) ?? []).filter(
              (tag) => tag.includes('max-width: 767px'),
            );
            assert.equal(mobileSources.length, 3); // AVIF, WebP and JPEG art direction.
            for (const source of mobileSources) {
              assert.match(source, /width="375" height="235"/);
              assert.match(source, /sizes="100vw"/);
              assert.match(source, /375w/);
              assert.match(source, /750w/); // The approved panorama supports a larger mobile crop.
            }
            // Verify the encoded crop, not just source width/height attributes.
            const jpeg = mobileSources.find((source) =>
              source.includes('image/jpeg'),
            );
            const srcset = jpeg.match(/srcset="([^"]+)"/)[1];
            const cropUrl = srcset
              .split(',')
              .find((entry) => /\s375w$/.test(entry.trim()))
              .trim()
              .split(/\s+/)[0];
            const metadata = await imageMetadata(
              await readFile(new URL(`.${cropUrl}`, output)),
            );
            assert.equal(metadata.width, 375);
            assert.equal(metadata.height, 235);
            const [width, height] = hero
              .match(/<img[^>]+width="(\d+)" height="(\d+)"/)
              .slice(1)
              .map(Number);
            assert.ok(
              hero.includes(
                `sizes="(max-width: 1199px) max(100vw, ${Math.ceil((440 * width) / height)}px), 100vw"`,
              ),
            );
          } else {
            assert.doesNotMatch(
              html,
              /<img[\s>]|<picture[\s>]|<figcaption[\s>]/,
            );
            if (state === 'placeholder') {
              assert.match(html, /class="hero__placeholder/);
            } else {
              assert.doesNotMatch(
                html,
                /class="hero__placeholder|class="hero__media/,
              );
            }
          }
        });
      }
    }
  },
);
