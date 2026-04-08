export class TokenBucket {
  constructor({ capacity, initialTokens = capacity }) {
    this.capacity = capacity;
    this.tokens = Math.min(initialTokens, capacity);
  }

  allow() {
    if (this.tokens > 0) {
      this.tokens -= 1;
      return true;
    }
    return false;
  }

  refill(n) {
    this.tokens = Math.min(this.capacity, this.tokens + n);
  }
}
