export function buildCiFullReport({ testsPassed, demosPassed, gatePassed }) {
  const failedStages = [];
  if (!testsPassed) failedStages.push('tests');
  if (!demosPassed) failedStages.push('demos');
  if (!gatePassed) failedStages.push('gate');

  return {
    passed: failedStages.length === 0,
    failedStages,
    summary: {
      testsPassed,
      demosPassed,
      gatePassed
    }
  };
}
