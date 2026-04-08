# Token Bucket Rate Limiting


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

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