# scripts

## ci-gate.js
A local production-like CI gate mock that combines:
1. test status
2. integrated security gate status

### Profiles
- `dev`: relaxed defaults (higher IaC tolerance, mTLS optional)
- `staging`: strict defaults
- `prod`: strict defaults

### Run (human readable)
```bash
node scripts/ci-gate.js --profile=prod --testsPassed=true --trivyCritical=0 --cosignVerified=true --sbomGenerated=true --iacHigh=0 --mtlsEnforced=true --rbacLeastPrivilege=true
```

### Run (JSON output)
```bash
node scripts/ci-gate.js --profile=prod --json=true --testsPassed=true --trivyCritical=0 --cosignVerified=true --sbomGenerated=true --iacHigh=0 --mtlsEnforced=true --rbacLeastPrivilege=true
```

### Write output file
```bash
node scripts/ci-gate.js --profile=prod --json=true --output-file=reports/ci-gate.json --testsPassed=true --trivyCritical=0 --cosignVerified=true --sbomGenerated=true --iacHigh=0 --mtlsEnforced=true --rbacLeastPrivilege=true
```

## ci-full.js
Runs a local full pipeline (`npm test` + `npm run demo:all` + `npm run ci:gate:pass`) and writes a combined report.

```bash
node scripts/ci-full.js --output-file=reports/ci-full-report.json
```

Exit code is non-zero when gate fails.
