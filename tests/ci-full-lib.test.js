import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCiFullReport } from '../scripts/ci-full-lib.js';

test('ci full report passes when all stages pass', () => {
  const r = buildCiFullReport({ testsPassed: true, demosPassed: true, gatePassed: true });
  assert.equal(r.passed, true);
  assert.deepEqual(r.failedStages, []);
});

test('ci full report lists failed stages', () => {
  const r = buildCiFullReport({ testsPassed: true, demosPassed: false, gatePassed: false });
  assert.equal(r.passed, false);
  assert.deepEqual(r.failedStages, ['demos', 'gate']);
});
