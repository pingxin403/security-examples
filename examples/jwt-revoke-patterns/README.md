# JWT Revoke Patterns (Short TTL + Blacklist)


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Show how to combine short-lived access tokens with Redis blacklist revocation.

## Threat Model
- Stolen access token replay
- Logout token reuse

## Run
```bash
npm install
node demo.js
```

## Expected Output
- Fresh token accepted
- Revoked token rejected

## Extension Tasks
- Add refresh token rotation
- Add user token versioning