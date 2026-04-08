import { createPkcePair } from './lib.js';

const pair = createPkcePair();
console.log('code_verifier =', pair.verifier);
console.log('code_challenge =', pair.challenge);
console.log('mock_exchange =', pair.challenge.length > 10 ? 'ok' : 'fail');
