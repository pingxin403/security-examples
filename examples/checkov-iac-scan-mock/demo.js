import { evaluateIaCScan } from './lib.js';

console.log('iac_fail =>', evaluateIaCScan({ high: 2, medium: 4, thresholdHigh: 0 }));
console.log('iac_pass =>', evaluateIaCScan({ high: 0, medium: 7, thresholdHigh: 0 }));
