import assert from 'node:assert/strict';
import test from 'node:test';
import {
  validateForm,
  acceptedReceipt,
  safeFormEndpoint,
} from '../src/data/form.ts';

const valid = {
  municipality: 'Madrid',
  services: ['fences', 'drainage'],
  description: 'A fence beside the plot.',
  contact: 'owner@example.com',
  name: '',
};
test('form accepts either an email or an international/local phone and multiple known services', () => {
  for (const contact of [
    'owner@example.com',
    '+34 600 123 456',
    '(600) 123-456',
  ])
    assert.deepEqual(validateForm({ ...valid, contact }), []);
  assert.deepEqual(validateForm({ ...valid, services: ['other'] }), []);
});
test('form rejects empty, oversized, malformed and unknown values with field-specific errors', () => {
  assert.deepEqual(
    validateForm({
      municipality: ' ',
      services: [],
      description: ' ',
      contact: 'invalid',
      name: '',
    }),
    ['municipality', 'services', 'description', 'contact'],
  );
  for (const contact of [
    '@example.com',
    'a@b',
    '123',
    '+1234567890123456',
    'javascript:123456789',
  ])
    assert.ok(validateForm({ ...valid, contact }).includes('contact'));
  assert.deepEqual(validateForm({ ...valid, services: ['unknown'] }), [
    'services',
  ]);
  assert.deepEqual(
    validateForm({
      ...valid,
      municipality: 'a'.repeat(121),
      description: 'a'.repeat(3001),
    }),
    ['municipality', 'description'],
  );
});
test('form never treats an unconfirmed or ambiguous response as success', () => {
  for (const value of [
    null,
    true,
    {},
    { accepted: true },
    { accepted: true, submissionId: '' },
    { accepted: false, submissionId: '123' },
    { ok: true },
  ])
    assert.equal(acceptedReceipt(value), false);
  assert.equal(
    acceptedReceipt({ accepted: true, submissionId: 'test-receipt' }),
    true,
  );
});
test('form endpoints require HTTPS and cannot contain credentials, query data or a fragment', () => {
  for (const endpoint of [
    null,
    '',
    '/api',
    'http://example.com/form',
    'javascript:alert(1)',
    'https://secret@example.com/form',
    'https://example.com/form?key=secret',
    'https://example.com/form#result',
  ])
    assert.equal(safeFormEndpoint(endpoint), null);
  assert.equal(
    safeFormEndpoint('https://forms.example.invalid/request'),
    'https://forms.example.invalid/request',
  );
});
