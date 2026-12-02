import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { es } from '../src/data/locales/es.ts';
import { ru } from '../src/data/locales/ru.ts';
import { en } from '../src/data/locales/en.ts';

test('editorial sections retain page order, the process contact link and honest demo reviews', async () => {
  for (const [lang, dictionary] of Object.entries({ es, ru, en })) {
    const html = await readFile(
      new URL(`../dist/${lang}/index.html`, import.meta.url),
      'utf8',
    );
    const ids = [
      'inicio',
      'servicios',
      'precios',
      'zona-de-trabajo',
      'como-trabajamos',
      'opiniones',
      'preguntas-frecuentes',
      'contacto',
    ];
    assert.doesNotMatch(
      html,
      /id="(?:transformacion|photo-rail)"|data-photo-carousel/,
    );
    assert.match(html, /<body[^>]*data-page-entrance/);
    assert.match(html, /<header[^>]*data-entrance="header"/);
    assert.match(html, /<section[^>]*data-entrance="hero"/);
    const heading = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0];
    assert.ok(heading);
    assert.ok(heading.includes(`aria-label="${dictionary.hero.title}"`));
    assert.equal(
      heading
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
      dictionary.hero.title,
    );
    assert.match(heading, /data-entrance-letter/);
    const floating = html.match(
      /<a\b[^>]*data-floating-whatsapp[^>]*>[\s\S]*?<\/a>/,
    )?.[0];
    assert.ok(floating);
    assert.ok(
      floating.includes(
        `aria-label="${dictionary.sections.whatsappDialog.floatingLabel}"`,
      ),
    );
    assert.match(floating, /href="#contacto"/);
    assert.match(floating, /data-whatsapp-trigger/);
    assert.match(floating, /<img[^>]+alt=""/);
    assert.equal(floating.replace(/<[^>]+>/g, '').trim(), '');
    let previous = -1;
    for (const id of ids) {
      const index = html.indexOf(`id="${id}"`);
      assert.ok(index > previous, `${lang}: ${id}`);
      previous = index;
    }
    assert.match(html, new RegExp(`href="/${lang}/#opiniones"`));
    const process = html.match(
      /<section[^>]*id="como-trabajamos"[^>]*>[\s\S]*?<\/section>/,
    )?.[0];
    assert.ok(process);
    assert.match(process, /href="#contacto"[^>]*data-whatsapp-trigger/);
    assert.ok(process.includes(dictionary.sections.process.cta));
    const reviews = html.match(
      /<section[^>]*id="opiniones"[\s\S]*?<\/section>/,
    )?.[0];
    assert.ok(reviews);
    assert.match(reviews, /data-demo-reviews/);
    assert.ok(reviews.includes(dictionary.sections.reviews.disclaimer));
    assert.ok(reviews.includes(dictionary.sections.reviews.demoLabel));
    assert.equal((reviews.match(/<blockquote[\s>]/g) ?? []).length, 3);
    assert.equal((reviews.match(/<small[\s>]/g) ?? []).length, 3);
    for (const item of dictionary.sections.reviews.items) {
      assert.ok(reviews.includes(item.author));
      assert.ok(reviews.includes(item.text));
      assert.ok(
        reviews.includes(
          dictionary.sections.services.items[item.service].title,
        ),
      );
    }
    assert.doesNotMatch(
      html,
      /AggregateRating|ReviewAction|"@type"\s*:\s*"Review"|itemprop="ratingValue"/,
    );
    assert.match(html, /name="robots" content="noindex, nofollow"/);
  }
});
