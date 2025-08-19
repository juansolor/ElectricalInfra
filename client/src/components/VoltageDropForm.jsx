import React, { useState } from 'react';

export default function VoltageDropForm({ onCalc }) {
  const [state, setState] = useState({
    length_m: 50,
    current_A: 40,
    voltage_V: 380,
    phases: 3,
    section_mm2: 16,
    material: 'Cu'
  });

  const update = e =>
    setState(s => ({
      ...s,
      [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value
    }));

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 12, padding: 12 }}>
      <h3>Caída de Tensión</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        <label>Longitud (m)
          <input name="length_m" type="number" value={state.length_m} onChange={update} />
        </label>
        <label>Corriente (A)
          <input name="current_A" type="number" value={state.current_A} onChange={update} />
        </label>
        <label>Tensión (V)
          <input name="voltage_V" type="number" value={state.voltage_V} onChange={update} />
        </label>
        <label>Fases
          <input name="phases" type="number" value={state.phases} onChange={update} />
        </label>
        <label>Sección (mm²)
          <input name="section_mm2" type="number" value={state.section_mm2} onChange={update} />
        </label>
        <label>Material
          <select name="material" value={state.material} onChange={update}>
            <option>Cu</option>
            <option>Al</option>
          </select>
        </label>
      </div>
      <button onClick={() => onCalc('/api/calc/voltage-drop', state)}>Calcular ΔV</button>
    </div>
  );
}
