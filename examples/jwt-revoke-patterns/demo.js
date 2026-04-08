import { createTokenStore } from './lib.js';

const token = 'access-token-123';
const store = createTokenStore(token);

console.log('[1] fresh token valid =', store.verify(token));
store.revoke(token);
console.log('[2] revoked token valid =', store.verify(token));
