import { runPipeline } from './lib.js';

console.log('case_trivy_fail =>', runPipeline({ trivyCritical: 2, cosignVerified: true, sbomGenerated: true }));
console.log('case_cosign_fail =>', runPipeline({ trivyCritical: 0, cosignVerified: false, sbomGenerated: true }));
console.log('case_pass =>', runPipeline({ trivyCritical: 0, cosignVerified: true, sbomGenerated: true }));
