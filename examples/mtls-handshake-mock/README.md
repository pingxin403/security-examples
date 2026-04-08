# mTLS Handshake Mock


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Show that mutual TLS requires both client and server certificate trust.

## Threat Model
- Impersonated client without trusted certificate
- MITM server with untrusted certificate

## Run
```bash
node demo.js
```

## Expected Output
- both trusted => success
- either side untrusted => fail

## Extension Tasks
- Add cert expiry checks
- Add certificate revocation simulation