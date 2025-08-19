// Estimate main breaker using branch breakers and simultaneity/diversity factor
export function panelMainBreaker({ branch_breakers = [], simultaneity = 0.6 }) {
  if (!branch_breakers.length) throw new Error('branch_breakers is required');
  const sumBranch = branch_breakers.reduce((s,b)=> s + (b.rating_A || 0), 0);
  const demand = sumBranch * simultaneity;
  const standardBreakers = [63, 80, 100, 125, 160, 200, 250, 320, 400, 630];
  const pick = standardBreakers.find(b => b >= demand) || standardBreakers[standardBreakers.length-1];
  return {
    branch_breakers_sum_A: sumBranch,
    simultaneity,
    estimated_main_breaker_A: pick,
    note: 'Fine-tune with detailed load profiles and local code.'
  };
}
