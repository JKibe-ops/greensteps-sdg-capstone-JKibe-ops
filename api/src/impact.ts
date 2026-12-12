export function calculateImpact(challengeImpactKg: number, completionPercent: number) {
  const boundedPercent = Math.max(0, Math.min(100, completionPercent));
  return Math.round(challengeImpactKg * (boundedPercent / 100) * 10) / 10;
}

export function treesEquivalent(carbonKg: number) {
  return Math.round((carbonKg / 21) * 10) / 10;
}
