export function simulateMutualTlsHandshake({ clientCertTrusted, serverCertTrusted }) {
  if (!clientCertTrusted) {
    return { success: false, reason: 'client_cert_untrusted' };
  }
  if (!serverCertTrusted) {
    return { success: false, reason: 'server_cert_untrusted' };
  }
  return { success: true, reason: 'handshake_ok' };
}
