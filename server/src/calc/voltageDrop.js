// voltageDrop.js
export function voltageDrop({ length_m, current_A, voltage_V, phases = 3, section_mm2, material = 'Cu' }) {
  if (!length_m || !current_A || !voltage_V || !section_mm2) {
    throw new Error('length_m, current_A, voltage_V y section_mm2 son requeridos');
  }

  // Resistividades típicas en Ω·mm²/m
  const resistivities = { Cu: 0.018, Al: 0.029 };
  const rho = resistivities[material] || resistivities.Cu;

  // Fórmulas
  let deltaV;
  if (phases === 1) {
    deltaV = (2 * length_m * current_A * rho) / section_mm2;
  } else {
    deltaV = (Math.sqrt(3) * length_m * current_A * rho) / section_mm2;
  }

  const percent = (deltaV / voltage_V) * 100;

  return {
    input: { length_m, current_A, voltage_V, phases, section_mm2, material },
    deltaV_V: Number(deltaV.toFixed(2)),
    deltaV_percent: Number(percent.toFixed(2)),
    note: 'Valores aproximados, ajustar con tablas de norma (ABNT/IEC/NEC).'
  };
}
