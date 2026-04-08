import { simulateMutualTlsHandshake } from './lib.js';

console.log('both trusted =>', simulateMutualTlsHandshake({ clientCertTrusted: true, serverCertTrusted: true }));
console.log('client untrusted =>', simulateMutualTlsHandshake({ clientCertTrusted: false, serverCertTrusted: true }));
console.log('server untrusted =>', simulateMutualTlsHandshake({ clientCertTrusted: true, serverCertTrusted: false }));
