import { runPipeline } from '../supply-chain-pipeline-mock/lib.js';
import { evaluateIaCScan } from '../checkov-iac-scan-mock/lib.js';

export function evaluateIntegratedGate(input) {
  const sc = runPipeline({
    trivyCritical: input.trivyCritical,
    cosignVerified: input.cosignVerified,
    sbomGenerated: input.sbomGenerated
  });
  if (!sc.passed) {
    return { passed: false, stage: sc.stage, reason: sc.reason };
  }

  const iac = evaluateIaCScan({
    high: input.iacHigh,
    medium: input.iacMedium || 0,
    thresholdHigh: input.iacThresholdHigh
  });
  if (!iac.passed) {
    return { passed: false, stage: 'checkov', reason: iac.reason };
  }

  if (!input.mtlsEnforced) {
    return { passed: false, stage: 'mtls', reason: 'mtls_not_enforced' };
  }

  if (!input.rbacLeastPrivilege) {
    return { passed: false, stage: 'rbac', reason: 'rbac_not_least_privilege' };
  }

  return { passed: true, stage: 'done', reason: 'all_gates_satisfied' };
}
