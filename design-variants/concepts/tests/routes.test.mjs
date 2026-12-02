import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const concepts = ['almanaque', 'plano', 'horizonte', 'azulejo'];
const languages = ['es', 'ru', 'en'];
const html = (route) =>
  readFile(new URL('../dist/' + route + 'index.html', import.meta.url), 'utf8');

test('comparison page links to each localized concept', async () => {
  const page = await html('');
  for (const concept of concepts) {
    for (const language of languages)
      assert.ok(page.includes('href="/' + concept + '/' + language + '/"'));
  }
});

for (const concept of concepts) {
  for (const language of languages) {
    test(concept + ' / ' + language, async () => {
      const page = await html(concept + '/' + language + '/');
      assert.ok(page.includes('<html lang="' + language + '"'));
      assert.match(page, /name="robots" content="noindex, nofollow"/);
      assert.equal((page.match(/<h1\b/g) ?? []).length, 1);
      assert.ok(page.includes('id="contacto"'));
      assert.ok(page.includes('data-wa-dialog'));
      for (const sibling of languages)
        assert.ok(page.includes('href="/' + concept + '/' + sibling + '/"'));
    });
  }
}

test('Horizonte exposes the same section targets in both navigation layouts', async () => {
  for (const language of languages) {
    const page = await html('horizonte/' + language + '/');
    const linksOf = (className) => {
      const nav = page.match(
        new RegExp('<nav class="' + className + '"[^>]*>([\\s\\S]*?)</nav>'),
      );
      assert.ok(nav);
      return Array.from(
        nav[1].matchAll(/href="#([^"]+)"/g),
        (match) => match[1],
      );
    };
    const targets = linksOf('hz-bar__nav');
    assert.ok(targets.includes('servicios') && targets.includes('contacto'));
    assert.deepEqual(targets, linksOf('hz-menu__panel'));
    for (const id of targets) assert.ok(page.includes('id="' + id + '"'));
  }
});
