# OAuth2 + PKCE Mock Flow


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Demonstrate auth code + code verifier exchange concept.

## Threat Model
- Auth code interception in public clients

## Run
```bash
node demo.js
```

## Expected Output
- Verifier generated
- Challenge generated
- Mock exchange validates verifier/challenge relation

## Extension Tasks
- Add local callback HTTP server
- Add state and nonce validation