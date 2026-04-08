const token = 'access-token-123';
const blacklist = new Set();

function verifyToken(t) {
  if (blacklist.has(t)) return false;
  return t === token;
}

console.log('[1] fresh token valid =', verifyToken(token));
blacklist.add(token);
console.log('[2] revoked token valid =', verifyToken(token));
