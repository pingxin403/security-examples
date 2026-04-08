# Checkov IaC Scan Mock


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Model policy gate behavior for IaC scan results.

## Threat Model
- Misconfigured cloud/network resources reaching production

## Run
```bash
node demo.js
```

## Expected Output
- high findings above threshold => fail
- high findings within threshold => pass

## Extension Tasks
- Add per-rule allowlist
- Add severity weighting model