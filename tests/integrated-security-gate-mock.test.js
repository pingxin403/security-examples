import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateIntegratedGate } from '../examples/integrated-security-gate-mock/lib.js';

test('integrated gate fails on first violated stage by order', () => {
  const result = evaluateIntegratedGate({
    trivyCritical: 0,
    cosignVerified: true,
    sbomGenerated: true,
    iacHigh: 2,
    iacThresholdHigh: 0,
    mtlsEnforced: false,
    rbacLeastPrivilege: false
  });

  assert.equal(result.passed, false);
  assert.equal(result.stage, 'checkov');
});

test('integrated gate fails at mtls when previous gates pass', () => {
  const result = evaluateIntegratedGate({
    trivyCritical: 0,
    cosignVerified: true,
    sbomGenerated: true,
    iacHigh: 0,
    iacThresholdHigh: 0,
    mtlsEnforced: false,
    rbacLeastPrivilege: true
  });

  assert.equal(result.passed, false);
  assert.equal(result.stage, 'mtls');
});

test('integrated gate fails at rbac when mtls passes', () => {
  const result = evaluateIntegratedGate({
    trivyCritical: 0,
    cosignVerified: true,
    sbomGenerated: true,
    iacHigh: 0,
    iacThresholdHigh: 0,
    mtlsEnforced: true,
    rbacLeastPrivilege: false
  });

  assert.equal(result.passed, false);
  assert.equal(result.stage, 'rbac');
});

test('integrated gate passes when all checks are satisfied', () => {
  const result = evaluateIntegratedGate({
    trivyCritical: 0,
    cosignVerified: true,
    sbomGenerated: true,
    iacHigh: 0,
    iacThresholdHigh: 0,
    mtlsEnforced: true,
    rbacLeastPrivilege: true
  });

  assert.equal(result.passed, true);
  assert.equal(result.stage, 'done');
});
