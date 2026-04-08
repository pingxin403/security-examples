import { createIdempotencyStore } from './lib.js';

const store = createIdempotencyStore();
console.log(store.handle('k1', { amount: 100 }));
console.log(store.handle('k1', { amount: 100 }));
