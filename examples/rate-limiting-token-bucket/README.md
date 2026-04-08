# Token Bucket Rate Limiting

## Objective
Demonstrate token bucket limiter behavior under burst traffic.

## Threat Model
- API abuse and brute-force bursts

## Run
```bash
node demo.js
```

## Expected Output
- Early requests allowed
- Excess requests denied until refill

## Extension Tasks
- Per-user buckets
- Redis distributed bucket
