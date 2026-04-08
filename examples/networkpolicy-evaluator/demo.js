import { canConnect } from './lib.js';

const policy = {
  targetApp: 'api',
  ingressFromApps: ['frontend']
};

console.log('frontend -> api:', canConnect(policy, 'frontend', 'api'));
console.log('worker -> api:', canConnect(policy, 'worker', 'api'));
console.log('frontend -> db:', canConnect(policy, 'frontend', 'db'));
