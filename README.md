# security-examples

Practical backend security examples mapped to the **《后端工程师安全精进》** article series.

## Quick Start

### Prerequisites
- Node.js 18+

### Install
```bash
npm install
```

### Run tests
```bash
npm test
```

### Run one example
```bash
cd examples/jwt-revoke-patterns
node demo.js
```

### Run all demos
```bash
npm run demo:all
```

## Publish Notes

- This repository contains **educational runnable mocks** and simplified evaluators.
- It is **not production-ready security infrastructure**.
- Use these examples to understand control logic and integration patterns before hardening for real environments.

## Example Maturity Labels

- **runnable-mock**: demonstrates decision logic and expected behavior locally.
- **integration-mock**: combines multiple controls into one gate flow.

## Examples Index

- `examples/jwt-revoke-patterns` (runnable-mock)
- `examples/idempotency-redis` (runnable-mock)
- `examples/rate-limiting-token-bucket` (runnable-mock)
- `examples/secure-file-upload` (runnable-mock)
- `examples/oauth2-pkce-mock` (runnable-mock)
- `examples/mtls-handshake-mock` (runnable-mock)
- `examples/k8s-rbac-evaluator` (runnable-mock)
- `examples/networkpolicy-evaluator` (runnable-mock)
- `examples/supply-chain-pipeline-mock` (integration-mock)
- `examples/checkov-iac-scan-mock` (runnable-mock)
- `examples/integrated-security-gate-mock` (integration-mock)

See mapping in `docs/article-mapping.md`.

## Developer Docs
- `docs/CONTRIBUTING.md`
- `scripts/README.md`

## Local CI Gate Mock
```bash
npm run ci:gate:pass
npm run ci:gate:fail
```

## Project Goal

Turn article concepts into executable demos, so readers can verify security behavior locally.
