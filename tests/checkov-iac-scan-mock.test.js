import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateIaCScan } from '../examples/checkov-iac-scan-mock/lib.js';

test('iac scan fails when high severity issues exceed threshold', () => {
  const result = evaluateIaCScan({ high: 3, medium: 2, thresholdHigh: 0 });
  assert.equal(result.passed, false);
  assert.equal(result.reason, 'high_severity_threshold_exceeded');
});

test('iac scan passes when high severity is within threshold', () => {
  const result = evaluateIaCScan({ high: 0, medium: 5, thresholdHigh: 0 });
  assert.equal(result.passed, true);
  assert.equal(result.reason, 'policy_satisfied');
});
