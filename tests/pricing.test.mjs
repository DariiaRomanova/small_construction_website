import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { es } from '../src/data/locales/es.ts';
import { ru } from '../src/data/locales/ru.ts';
import { en } from '../src/data/locales/en.ts';
import { formatSamplePrice, serviceIds } from '../src/data/services.ts';

test('the localized catalog shows matching sample ranges and keeps the legacy price anchor', async () => {
  for (const [lang, dictionary] of Object.entries({ es, ru, en })) {
    const html = await readFile(
      new URL('../dist/' + lang + '/index.html', import.meta.url),
      'utf8',
    );
    const services = html.match(
      /<section[^>]+id="servicios"[\s\S]*?<\/section>/,
    )?.[0];
    assert.ok(services);
    assert.match(services, /<h2[^>]+id="precios"/);
    assert.doesNotMatch(html, /<section[^>]+id="(?:precios|transformacion)"/);
    assert.ok(html.includes('href="/' + lang + '/#servicios"'));
    assert.ok(!html.includes('href="/' + lang + '/#precios"'));
    assert.ok(services.includes(dictionary.sections.services.intro));
    assert.ok(services.includes(dictionary.sections.services.priceNote));
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    for (const id of serviceIds) {
      const price = formatSamplePrice(
        id,
        lang,
        dictionary.sections.services.priceUnits,
      );
      const entry = services.match(
        new RegExp(
          '<details[^>]+data-service="' + id + '"[\\s\\S]*?</details>',
        ),
      )?.[0];
      assert.ok(entry, id);
      assert.equal(entry.split(price).length - 1, 2);
    }
    assert.match(services, /href="#contacto"/);
  }
});
