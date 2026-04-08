export function getProfileConfig(profile) {
  const p = (profile || 'dev').toLowerCase();
  if (p === 'prod') {
    return { iacThresholdHigh: 0, requireMtls: true, requireRbacLeastPrivilege: true };
  }
  if (p === 'staging') {
    return { iacThresholdHigh: 0, requireMtls: true, requireRbacLeastPrivilege: true };
  }
  return { iacThresholdHigh: 1, requireMtls: false, requireRbacLeastPrivilege: true };
}

export function decideCiGate({ testsPassed, integratedGatePassed }) {
  if (!testsPassed) {
    return { passed: false, stage: 'tests', reason: 'unit_or_integration_tests_failed' };
  }
  if (!integratedGatePassed) {
    return { passed: false, stage: 'integrated_gate', reason: 'security_gate_failed' };
  }
  return { passed: true, stage: 'done', reason: 'all_required_checks_passed' };
}

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

export function formatGateOutput(obj, asJson = false) {
  return asJson ? JSON.stringify(obj) : String(obj);
}

export function writeOutputFile(path, payload) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(payload, null, 2));
}
