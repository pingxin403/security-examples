export function canConnect(policy, sourceApp, targetApp) {
  if (policy.targetApp !== targetApp) return false;
  return (policy.ingressFromApps || []).includes(sourceApp);
}
