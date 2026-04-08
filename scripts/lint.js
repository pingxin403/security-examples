#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const requiredScripts = [
  'test',
  'demo:all',
  'ci:gate:pass',
  'ci:full'
];

let ok = true;
const pkgPath = join(process.cwd(), 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));

for (const name of requiredScripts) {
  if (!pkg.scripts || !pkg.scripts[name]) {
    ok = false;
    console.error(`[lint] missing script: ${name}`);
  }
}

if (!pkg.engines || !pkg.engines.node) {
  ok = false;
  console.error('[lint] missing engines.node in package.json');
}

if (ok) {
  console.log('[lint] basic project checks passed');
} else {
  process.exit(1);
}
