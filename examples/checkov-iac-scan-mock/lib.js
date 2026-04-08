export function evaluateIaCScan({ high, medium, thresholdHigh = 0 }) {
  if (high > thresholdHigh) {
    return {
      passed: false,
      reason: 'high_severity_threshold_exceeded',
      summary: { high, medium, thresholdHigh }
    };
  }
  return {
    passed: true,
    reason: 'policy_satisfied',
    summary: { high, medium, thresholdHigh }
  };
}
