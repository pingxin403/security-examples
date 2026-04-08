let tokens = 3;
const capacity = 3;

function allow() {
  if (tokens > 0) {
    tokens -= 1;
    return true;
  }
  return false;
}

for (let i = 1; i <= 5; i++) {
  console.log(`request_${i}:`, allow() ? 'allow' : 'deny');
}

tokens = Math.min(capacity, tokens + 2);
console.log('after refill:', allow() ? 'allow' : 'deny');
