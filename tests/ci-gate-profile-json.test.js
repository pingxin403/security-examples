import test from 'node:test';
import assert from 'node:assert/strict';
import { getProfileConfig, formatGateOutput } from '../scripts/ci-gate-lib.js';

test('profile prod is stricter than dev', () => {
  const dev = getProfileConfig('dev');
  const prod = getProfileConfig('prod');
  assert.ok(prod.iacThresholdHigh <= dev.iacThresholdHigh);
  assert.equal(prod.requireMtls, true);
});

test('formatGateOutput returns json text when requested', () => {
  const text = formatGateOutput({ passed: true, stage: 'done' }, true);
  const parsed = JSON.parse(text);
  assert.equal(parsed.passed, true);
  assert.equal(parsed.stage, 'done');
});
