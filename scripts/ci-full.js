#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { buildCiFullReport } from './ci-full-lib.js';
import { writeOutputFile } from './ci-gate-lib.js';

function run(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: 'inherit' });
  return r.status === 0;
}

const reportPathArg = (process.argv.find(a => a.startsWith('--output-file=')) || '--output-file=reports/ci-full-report.json').split('=')[1];

const testsPassed = run('npm', ['test']);
const demosPassed = run('npm', ['run', 'demo:all']);
const gatePassed = run('npm', ['run', 'ci:gate:pass']);

const report = buildCiFullReport({ testsPassed, demosPassed, gatePassed });
writeOutputFile(reportPathArg, report);

console.log('ci_full_report =', report);
if (!report.passed) process.exit(1);
