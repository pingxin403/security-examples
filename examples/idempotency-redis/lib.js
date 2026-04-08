export function createIdempotencyStore() {
  const store = new Map();
  return {
    handle(key, payload) {
      if (store.has(key)) return { status: 'already_processed' };
      store.set(key, payload);
      return { status: 'processed', payload };
    }
  };
}
