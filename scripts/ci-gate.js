#!/usr/bin/env node
import { decideCiGate, getProfileConfig, formatGateOutput, writeOutputFile } from './ci-gate-lib.js';
import { evaluateIntegratedGate } from '../examples/integrated-security-gate-mock/lib.js';

function parseFlag(name, defaultValue = false) {
  const key = `--${name}=`;
  const arg = process.argv.find((a) => a.startsWith(key));
  if (!arg) return defaultValue;
  return arg.slice(key.length) === 'true';
}

const profileArg = (process.argv.find(a => a.startsWith('--profile=')) || '--profile=dev').split('=')[1];
const profile = getProfileConfig(profileArg);
const outputJson = parseFlag('json', false);
const outputFile = (process.argv.find(a => a.startsWith('--output-file=')) || '').split('=')[1] || null;

const testsPassed = parseFlag('testsPassed', true);
const integratedInput = {
  trivyCritical: Number((process.argv.find(a => a.startsWith('--trivyCritical=')) || '--trivyCritical=0').split('=')[1]),
  cosignVerified: parseFlag('cosignVerified', true),
  sbomGenerated: parseFlag('sbomGenerated', true),
  iacHigh: Number((process.argv.find(a => a.startsWith('--iacHigh=')) || '--iacHigh=0').split('=')[1]),
  iacThresholdHigh: Number((process.argv.find(a => a.startsWith('--iacThresholdHigh=')) || `--iacThresholdHigh=${profile.iacThresholdHigh}`).split('=')[1]),
  mtlsEnforced: parseFlag('mtlsEnforced', profile.requireMtls),
  rbacLeastPrivilege: parseFlag('rbacLeastPrivilege', profile.requireRbacLeastPrivilege)
};

const integrated = evaluateIntegratedGate(integratedInput);
const result = decideCiGate({ testsPassed, integratedGatePassed: integrated.passed });

const payload = { profile: profileArg, integrated_gate: integrated, ci_gate: result };
if (outputJson) {
  console.log(formatGateOutput(payload, true));
} else {
  console.log('integrated_gate =', integrated);
  console.log('ci_gate =', result);
}

if (outputFile) {
  writeOutputFile(outputFile, payload);
}

if (!result.passed) process.exit(1);
