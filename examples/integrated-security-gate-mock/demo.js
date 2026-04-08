import { evaluateIntegratedGate } from './lib.js';

console.log('fail_checkov =>', evaluateIntegratedGate({
  trivyCritical: 0,
  cosignVerified: true,
  sbomGenerated: true,
  iacHigh: 1,
  iacThresholdHigh: 0,
  mtlsEnforced: true,
  rbacLeastPrivilege: true
}));

console.log('pass_all =>', evaluateIntegratedGate({
  trivyCritical: 0,
  cosignVerified: true,
  sbomGenerated: true,
  iacHigh: 0,
  iacThresholdHigh: 0,
  mtlsEnforced: true,
  rbacLeastPrivilege: true
}));
