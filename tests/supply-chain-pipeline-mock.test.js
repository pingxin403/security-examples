import test from 'node:test';
import assert from 'node:assert/strict';
import { runPipeline } from '../examples/supply-chain-pipeline-mock/lib.js';

test('pipeline fails when trivy finds critical vulnerabilities', () => {
  const result = runPipeline({ trivyCritical: 1, cosignVerified: true, sbomGenerated: true });
  assert.equal(result.passed, false);
  assert.equal(result.stage, 'trivy');
});

test('pipeline fails when cosign verification fails', () => {
  const result = runPipeline({ trivyCritical: 0, cosignVerified: false, sbomGenerated: true });
  assert.equal(result.passed, false);
  assert.equal(result.stage, 'cosign');
});

test('pipeline passes only when all checks pass', () => {
  const result = runPipeline({ trivyCritical: 0, cosignVerified: true, sbomGenerated: true });
  assert.equal(result.passed, true);
  assert.equal(result.stage, 'done');
});
