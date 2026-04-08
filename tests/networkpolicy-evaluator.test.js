import test from 'node:test';
import assert from 'node:assert/strict';
import { canConnect } from '../examples/networkpolicy-evaluator/lib.js';

test('network policy allows only explicit ingress source to target app', () => {
  const policy = {
    targetApp: 'api',
    ingressFromApps: ['frontend']
  };

  assert.equal(canConnect(policy, 'frontend', 'api'), true);
  assert.equal(canConnect(policy, 'worker', 'api'), false);
  assert.equal(canConnect(policy, 'frontend', 'db'), false);
});
