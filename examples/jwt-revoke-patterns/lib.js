export function createTokenStore(validToken) {
  const blacklist = new Set();
  return {
    verify(token) {
      if (blacklist.has(token)) return false;
      return token === validToken;
    },
    revoke(token) {
      blacklist.add(token);
    }
  };
}
