const store = new Map();

function handle(key, payload) {
  if (store.has(key)) return { status: 'already_processed' };
  store.set(key, payload);
  return { status: 'processed', payload };
}

console.log(handle('k1', { amount: 100 }));
console.log(handle('k1', { amount: 100 }));
