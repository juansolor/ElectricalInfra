// Conduit fill based on total conductor area and max fill ratio (e.g., 40%)
export function conduitFill({ conductors = [], conduit_series = 'EMT', tables }) {
  if (!conductors.length) throw new Error('conductors is required');
  const totalArea = conductors.reduce((sum, c) => sum + (c.area_mm2 || 0) * (c.qty || 1), 0);
  const options = tables?.series?.[conduit_series] || [];
  // choose first conduit where 40% of internal area >= total conductors area
  const pick = options.find(o => o.internal_area_mm2 * 0.4 >= totalArea) || options[options.length - 1];
  return {
    total_conductors_area_mm2: totalArea,
    conduit_series,
    selected: pick,
    fill_ratio_used: 0.4,
    note: 'Adjust fill rules per your standard.'
  };
}
