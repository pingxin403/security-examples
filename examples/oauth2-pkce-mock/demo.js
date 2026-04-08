const crypto = require('crypto');

function base64url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

const verifier = base64url(crypto.randomBytes(32));
const challenge = base64url(crypto.createHash('sha256').update(verifier).digest());

console.log('code_verifier =', verifier);
console.log('code_challenge =', challenge);
console.log('mock_exchange =', challenge.length > 10 ? 'ok' : 'fail');
