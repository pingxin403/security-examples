import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { writeOutputFile } from '../scripts/ci-gate-lib.js';

test('writeOutputFile writes JSON payload to disk', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sec-examples-'));
  const out = join(dir, 'gate.json');
  const payload = { passed: true, stage: 'done' };

  writeOutputFile(out, payload);

  assert.equal(existsSync(out), true);
  const text = readFileSync(out, 'utf-8');
  const obj = JSON.parse(text);
  assert.equal(obj.passed, true);
  assert.equal(obj.stage, 'done');
});
