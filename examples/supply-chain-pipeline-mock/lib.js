export function runPipeline({ trivyCritical, cosignVerified, sbomGenerated }) {
  if (trivyCritical > 0) {
    return { passed: false, stage: 'trivy', reason: 'critical_vulnerabilities_found' };
  }
  if (!cosignVerified) {
    return { passed: false, stage: 'cosign', reason: 'signature_verification_failed' };
  }
  if (!sbomGenerated) {
    return { passed: false, stage: 'sbom', reason: 'sbom_missing' };
  }
  return { passed: true, stage: 'done', reason: 'all_checks_passed' };
}
