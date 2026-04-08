import test from 'node:test';
import assert from 'node:assert/strict';
import { safeName, isPngMagic } from '../examples/secure-file-upload/lib.js';

test('safeName keeps extension and removes traversal intent', () => {
  const out = safeName('../../avatar.php.png', () => 1700000000000);
  assert.equal(out, 'file_1700000000000.png');
});

test('isPngMagic validates signature', () => {
  assert.equal(isPngMagic([0x89, 0x50, 0x4E, 0x47, 0x00]), true);
  assert.equal(isPngMagic([0x3C, 0x73, 0x63, 0x72, 0x69]), false);
});
