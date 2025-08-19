// Local copy of calculation functions migrated from server/src/calc

export function cableSizingLocal(opts) {
  // reuse server logic but simpler
  const { power_kW, voltage_V, phases = 3, pf = 0.92, efficiency = 0.92, material = 'Cu', insulation = 'PVC', ambient_C = 30, tables, length_m = 1 } = opts;
  if (!power_kW || !voltage_V) throw new Error('power_kW and voltage_V are required');
  const I = phases === 3
    ? (power_kW * 1000) / (Math.sqrt(3) * voltage_V * pf * efficiency)
    : (power_kW * 1000) / (voltage_V * pf * efficiency);
  const table = (tables?.ampacity?.[material]?.[insulation]) || [];
  const row = table.find(r => adjustForAmbient(r.ampacity, ambient_C) >= I);
  const selected = row || table[table.length - 1];
  const result = {
    input: { power_kW, voltage_V, phases, pf, efficiency, material, insulation, ambient_C, length_m },
    current_A: Number(I.toFixed(2)),
    selected_section_mm2: selected?.section_mm2 ?? null,
    ampacity_A_at_30C: selected?.ampacity ?? null,
    derated_ampacity_A: selected ? Number(adjustForAmbient(selected.ampacity, ambient_C).toFixed(1)) : null,
    note: 'Local calc: validate with standards.'
  };

  // BOM: simple entry per circuit (per length_m)
  result.bom = {
    cables: [
      {
        description: `${material} ${insulation}`,
        section_mm2: selected?.section_mm2 ?? null,
        qty: 1,
        length_m: length_m
      }
    ],
    protections: []
  };

  return result;
}

function adjustForAmbient(ampacity, ambient_C) {
  const factor = Math.max(0.7, Math.min(1.2, 1 - 0.01 * (ambient_C - 30)));
  return ampacity * factor;
}

export function conduitFillLocal({ conductors = [], conduit_series = 'EMT', tables, length_m = 1 }) {
  if (!conductors.length) throw new Error('conductors is required');
  const totalArea = conductors.reduce((sum, c) => sum + (c.area_mm2 || 0) * (c.qty || 1), 0);
  const options = tables?.series?.[conduit_series] || [];
  const pick = options.find(o => o.internal_area_mm2 * 0.4 >= totalArea) || options[options.length - 1];
  const result = {
    total_conductors_area_mm2: totalArea,
    conduit_series,
    selected: pick,
    fill_ratio_used: 0.4,
    note: 'Local calc: adjust per standard.'
  };

  // BOM per length_m
  result.bom = {
    conduits: [
      {
        series: conduit_series,
        nominal_mm: pick?.nominal_mm ?? null,
        qty_m: length_m
      }
    ],
    conductors: conductors.map(c => ({ area_mm2: c.area_mm2, qty: c.qty, length_m }))
  };

  return result;
}

export function trayWidthLocal({ cables = [], fill_factor = 0.4, length_m = 1 }) {
  if (!cables.length) throw new Error('cables is required');
  const totalArea = cables.reduce((sum, c) => sum + Math.PI * Math.pow((c.diameter_mm || 0)/2, 2) * (c.qty || 1), 0);
  const requiredTrayArea = totalArea / fill_factor;
  const commonWidths = [50, 100, 150, 200, 300, 400, 500, 600];
  const suggestedWidth = commonWidths.find(w => w * 50 >= requiredTrayArea) || commonWidths[commonWidths.length - 1];
  const result = {
    total_cable_cross_section_mm2: Number(totalArea.toFixed(0)),
    required_tray_area_mm2: Number(requiredTrayArea.toFixed(0)),
    suggested_width_mm: suggestedWidth,
    assumed_side_height_mm: 50,
    note: 'Local calc: validate mechanically.'
  };

  // BOM per meter
  result.bom = {
    trays: [
      {
        width_mm: suggestedWidth,
        qty_m: length_m
      }
    ],
    cables: cables.map(c => ({ diameter_mm: c.diameter_mm, qty: c.qty, length_m }))
  };

  return result;
}

export function panelMainBreakerLocal({ branch_breakers = [], simultaneity = 0.6, length_m = 1 }) {
  if (!branch_breakers.length) throw new Error('branch_breakers is required');
  const sumBranch = branch_breakers.reduce((s,b)=> s + (b.rating_A || 0), 0);
  const demand = sumBranch * simultaneity;
  const standardBreakers = [63, 80, 100, 125, 160, 200, 250, 320, 400, 630];
  const pick = standardBreakers.find(b => b >= demand) || standardBreakers[standardBreakers.length-1];
  const result = {
    branch_breakers_sum_A: sumBranch,
    simultaneity,
    estimated_main_breaker_A: pick,
    note: 'Local calc: refine with load study.'
  };

  result.bom = {
    protections: [
      { type: 'Main breaker', rating_A: pick, qty: 1 }
    ],
    branch_breakers: branch_breakers.map(b => ({ rating_A: b.rating_A }))
  };

  return result;
}
