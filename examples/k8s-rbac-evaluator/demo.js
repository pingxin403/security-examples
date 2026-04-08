import { canI } from './lib.js';

const policy = {
  'serviceAccount:api-reader': [
    { verb: 'get', resource: 'pods' },
    { verb: 'list', resource: 'pods' }
  ]
};

console.log('can get pods =>', canI(policy, 'serviceAccount:api-reader', 'get', 'pods'));
console.log('can delete pods =>', canI(policy, 'serviceAccount:api-reader', 'delete', 'pods'));
console.log('unknown subject =>', canI(policy, 'serviceAccount:unknown', 'get', 'pods'));
