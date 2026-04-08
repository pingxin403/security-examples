# Idempotency Key with Redis-style Store


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Prevent duplicate business execution for retried requests.

## Threat Model
- Network retry causes double charge/order creation

## Run
```bash
node demo.js
```

## Expected Output
- First request processed
- Duplicate key returns already_processed

## Extension Tasks
- Replace Map with real Redis
- Add TTL and status transitions