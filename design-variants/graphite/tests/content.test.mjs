import assert from 'node:assert/strict';
import test from 'node:test';
import { getWhatsAppUrl } from '../src/data/whatsapp.ts';
import { es } from '../src/data/locales/es.ts';
import { ru } from '../src/data/locales/ru.ts';
import { en } from '../src/data/locales/en.ts';

test('every Hero locale supplies the same complete interface', () => {
  for (const dictionary of [es, ru, en]) {
    assert.deepEqual(
      Object.keys(dictionary.hero).sort(),
      Object.keys(es.hero).sort(),
    );
    for (const [key, value] of Object.entries(dictionary.hero)) {
      assert.ok(value.trim(), `Missing ${key}`);
      assert.doesNotMatch(value, /\[(?:TODO|TBD|ПОДТВЕРЖД)/);
    }
  }
});

test('WhatsApp never creates a destination from a missing or malformed number', () => {
  for (const value of [
    null,
    '',
    '0',
    '+34000000000',
    '34 000',
    '#',
    'javascript:alert(1)',
    '1234567890123456',
  ]) {
    assert.equal(getWhatsAppUrl(value), null);
  }
  // Synthetic input tests formatting only; never configured as a company contact.
  assert.equal(getWhatsAppUrl('12345678901'), 'https://wa.me/12345678901');
});

test('Header translations share complete labels and section IDs', () => {
  for (const dictionary of [es, ru, en]) {
    assert.deepEqual(
      Object.keys(dictionary.header).sort(),
      Object.keys(es.header).sort(),
    );
    assert.deepEqual(
      Object.keys(dictionary.header.links).sort(),
      Object.keys(es.header.links).sort(),
    );
    for (const value of Object.values(dictionary.header)) {
      if (typeof value === 'string') assert.ok(value.trim());
      else for (const label of Object.values(value)) assert.ok(label.trim());
    }
  }
});
