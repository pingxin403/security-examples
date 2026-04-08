import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateMutualTlsHandshake } from '../examples/mtls-handshake-mock/lib.js';

test('mTLS handshake succeeds only when both certs are trusted', () => {
  const ok = simulateMutualTlsHandshake({
    clientCertTrusted: true,
    serverCertTrusted: true
  });
  assert.equal(ok.success, true);

  const failClient = simulateMutualTlsHandshake({
    clientCertTrusted: false,
    serverCertTrusted: true
  });
  assert.equal(failClient.success, false);

  const failServer = simulateMutualTlsHandshake({
    clientCertTrusted: true,
    serverCertTrusted: false
  });
  assert.equal(failServer.success, false);
});
