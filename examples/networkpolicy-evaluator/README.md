# NetworkPolicy Evaluator (Mock)


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Model Kubernetes NetworkPolicy ingress allowlist behavior with a minimal evaluator.

## Threat Model
- Lateral movement from unauthorized pods
- Missing default-deny assumptions

## Run
```bash
node demo.js
```

## Expected Output
- allowed source to target app => true
- unauthorized source => false
- wrong target app => false

## Extension Tasks
- Add namespace selectors
- Add egress policy evaluation