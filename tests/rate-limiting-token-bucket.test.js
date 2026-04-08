import test from 'node:test';
import assert from 'node:assert/strict';
import { TokenBucket } from '../examples/rate-limiting-token-bucket/lib.js';

test('token bucket throttles when empty', () => {
  const b = new TokenBucket({ capacity: 2, initialTokens: 2 });
  assert.equal(b.allow(), true);
  assert.equal(b.allow(), true);
  assert.equal(b.allow(), false);
  b.refill(1);
  assert.equal(b.allow(), true);
});
