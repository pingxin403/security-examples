import test from 'node:test';
import assert from 'node:assert/strict';
import { canI } from '../examples/k8s-rbac-evaluator/lib.js';

test('rbac evaluator allows only explicitly granted verb-resource tuples', () => {
  const policy = {
    'serviceAccount:api-reader': [
      { verb: 'get', resource: 'pods' },
      { verb: 'list', resource: 'pods' }
    ]
  };

  assert.equal(canI(policy, 'serviceAccount:api-reader', 'get', 'pods'), true);
  assert.equal(canI(policy, 'serviceAccount:api-reader', 'delete', 'pods'), false);
  assert.equal(canI(policy, 'serviceAccount:unknown', 'get', 'pods'), false);
});
