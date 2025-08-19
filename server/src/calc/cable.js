// Simple 3φ current and cable selection based on a tiny lookup table.
// Replace/extend tables with ABNT NBR 5410/14039 or NEC values as needed.
export function cableSizing({
  power_kW, voltage_V, phases = 3, pf = 0.92, efficiency = 0.92,
  material = 'Cu', insulation = 'PVC', ambient_C = 30, tables
}) {
  if (!power_kW || !voltage_V) throw new Error('power_kW and voltage_V are required');
  const S_kVA = power_kW / (efficiency || 1) / 0.001; // convert to VA then kVA? We'll compute current directly.
  const I = phases === 3
    ? (power_kW * 1000) / (Math.sqrt(3) * voltage_V * pf * efficiency)
    : (power_kW * 1000) / (voltage_V * pf * efficiency);
  // Find minimal cable section whose ampacity >= I (very simplified)
  const table = (tables?.ampacity?.[material]?.[insulation]) || [];
  const row = table.find(r => adjustForAmbient(r.ampacity, ambient_C) >= I);
  const selected = row || table[table.length - 1];
  return {
    input: { power_kW, voltage_V, phases, pf, efficiency, material, insulation, ambient_C },
    current_A: Number(I.toFixed(2)),
    selected_section_mm2: selected?.section_mm2 ?? null,
    ampacity_A_at_30C: selected?.ampacity ?? null,
    derated_ampacity_A: selected ? Number(adjustForAmbient(selected.ampacity, ambient_C).toFixed(1)) : null,
    note: 'Use local standard tables; this is a minimal demonstrator.'
  };
}

function adjustForAmbient(ampacity, ambient_C) {
  // crude single factor: -1% per °C above 30, +1% per °C below 30, capped 0.7..1.2
  const factor = Math.max(0.7, Math.min(1.2, 1 - 0.01 * (ambient_C - 30)));
  return ampacity * factor;
}
