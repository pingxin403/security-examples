import test from 'node:test';
import assert from 'node:assert/strict';
import { createIdempotencyStore } from '../examples/idempotency-redis/lib.js';

test('same key only processes once', () => {
  const store = createIdempotencyStore();
  const first = store.handle('k1', { amount: 1 });
  const second = store.handle('k1', { amount: 1 });

  assert.equal(first.status, 'processed');
  assert.equal(second.status, 'already_processed');
});
