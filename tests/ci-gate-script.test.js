import test from 'node:test';
import assert from 'node:assert/strict';
import { decideCiGate } from '../scripts/ci-gate-lib.js';

test('ci gate fails when tests fail', () => {
  const result = decideCiGate({ testsPassed: false, integratedGatePassed: true });
  assert.equal(result.passed, false);
  assert.equal(result.stage, 'tests');
});

test('ci gate fails when integrated gate fails', () => {
  const result = decideCiGate({ testsPassed: true, integratedGatePassed: false });
  assert.equal(result.passed, false);
  assert.equal(result.stage, 'integrated_gate');
});

test('ci gate passes when all required checks pass', () => {
  const result = decideCiGate({ testsPassed: true, integratedGatePassed: true });
  assert.equal(result.passed, true);
  assert.equal(result.stage, 'done');
});
