# K8s RBAC Evaluator (Mock)


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Demonstrate least-privilege authorization by evaluating verb-resource tuples.

## Threat Model
- Over-permissive service account actions
- Missing explicit deny behavior

## Run
```bash
node demo.js
```

## Expected Output
- Explicitly granted action => true
- Ungranted action => false

## Extension Tasks
- Add namespace-scoped role support
- Add wildcard verb/resource matching