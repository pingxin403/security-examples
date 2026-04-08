# Contributing Guide

## Development Workflow
1. Add or update example logic in `examples/*`.
2. Add/adjust tests in `tests/*.test.js`.
3. Run `npm test`.
4. Keep example README sections complete: objective, threat model, run, expected output, extension tasks.

## Style
- Keep demos minimal and runnable.
- Prefer pure functions in `lib.js` for testability.
- Add metadata header in each example README:
  - `Status:` runnable-mock | integration-mock
  - `Owner:` team or maintainer
  - `Last Verified:` YYYY-MM-DD
