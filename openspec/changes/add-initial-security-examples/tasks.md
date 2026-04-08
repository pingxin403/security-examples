# Implementation Plan: add-initial-security-examples

## Overview

Implement initial practical security examples and documentation baseline for the `security-examples` repository.

## Tasks

- [x] 1. Create repository scaffold
  - Create `examples/` and `docs/`
  - Create subfolders for first batch examples

- [x] 2. Implement Example A: JWT revoke patterns
  - Add minimal Node.js demo
  - Cover short TTL + blacklist flow
  - Add README with run steps and expected output

- [x] 3. Implement Example B: Idempotency key with Redis
  - Add API endpoint demo
  - Prevent duplicate operation execution
  - Add README with test commands

- [x] 4. Implement Example C: API rate limiting
  - Add token bucket limiter demo
  - Show normal vs throttled requests
  - Add README with load simulation steps

- [x] 5. Implement Example D: Secure file upload
  - Add MIME + magic number validation demo
  - Demonstrate safe filename strategy
  - Add README with attack/fail examples

- [x] 6. Implement Example E: OAuth2 + PKCE mock flow
  - Add simplified local mock flow
  - Document auth code + verifier exchange
  - Add README with sequence diagram

- [x] 7. Add article mapping doc
  - Create `docs/article-mapping.md`
  - Map first 20 related article topics to examples

- [x] 8. Update root README
  - Add project purpose and quick start
  - Add examples index and prerequisites

- [x] 9. Verify runnable status
  - Validate each example startup command
  - Confirm docs paths and links are correct
