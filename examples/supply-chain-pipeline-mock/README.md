# Supply Chain Pipeline Mock (Trivy + Cosign + SBOM)


Status: integration-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Demonstrate a minimal security gate pipeline decision model.

## Threat Model
- Deploying vulnerable images
- Deploying unsigned/tampered images
- Missing software bill of materials

## Run
```bash
node demo.js
```

## Expected Output
- trivy critical > 0 => fail at trivy
- cosign verify false => fail at cosign
- all checks true => pass

## Extension Tasks
- Add Checkov stage for IaC checks
- Add policy severity thresholds