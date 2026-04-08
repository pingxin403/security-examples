import { TokenBucket } from './lib.js';

const b = new TokenBucket({ capacity: 3, initialTokens: 3 });
for (let i = 1; i <= 5; i++) {
  console.log(`request_${i}:`, b.allow() ? 'allow' : 'deny');
}
b.refill(2);
console.log('after refill:', b.allow() ? 'allow' : 'deny');
