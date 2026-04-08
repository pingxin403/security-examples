export function canI(policy, subject, verb, resource) {
  const rules = policy?.[subject] || [];
  return rules.some((r) => r.verb === verb && r.resource === resource);
}
