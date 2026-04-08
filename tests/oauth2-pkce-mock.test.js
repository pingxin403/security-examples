import test from 'node:test';
import assert from 'node:assert/strict';
import { createPkcePair } from '../examples/oauth2-pkce-mock/lib.js';

test('pkce pair has verifier and challenge', () => {
  const pair = createPkcePair();
  assert.ok(pair.verifier.length > 10);
  assert.ok(pair.challenge.length > 10);
});
