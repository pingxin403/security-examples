import test from 'node:test';
import assert from 'node:assert/strict';
import { createTokenStore } from '../examples/jwt-revoke-patterns/lib.js';

test('fresh token is valid then invalid after revoke', () => {
  const store = createTokenStore('t-1');
  assert.equal(store.verify('t-1'), true);
  store.revoke('t-1');
  assert.equal(store.verify('t-1'), false);
});
