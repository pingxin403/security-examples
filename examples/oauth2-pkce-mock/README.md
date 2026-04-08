# OAuth2 + PKCE Mock Flow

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
