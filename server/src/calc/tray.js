// Cable tray width from sum of cable diameters * spacing and fill factor
export function trayWidth({ cables = [], fill_factor = 0.4, tables }) {
  if (!cables.length) throw new Error('cables is required');
  const totalArea = cables.reduce((sum, c) => sum + Math.PI * Math.pow((c.diameter_mm || 0)/2, 2) * (c.qty || 1), 0);
  const requiredTrayArea = totalArea / fill_factor;
  // Suggest a common width from a basic list
  const commonWidths = [50, 100, 150, 200, 300, 400, 500, 600]; // mm
  const suggestedWidth = commonWidths.find(w => w * 50 >= requiredTrayArea) || commonWidths[commonWidths.length - 1]; // assume 50 mm side height
  return {
    total_cable_cross_section_mm2: Number(totalArea.toFixed(0)),
    required_tray_area_mm2: Number(requiredTrayArea.toFixed(0)),
    suggested_width_mm: suggestedWidth,
    assumed_side_height_mm: 50,
    note: 'Validate mechanical spacing and ventilation per standard.'
  };
}
