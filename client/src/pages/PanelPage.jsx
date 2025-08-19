import React from 'react'
import PanelForm from '../components/PanelForm.jsx'

export default function PanelPage({ onCalc }) {
  return (
    <div>
      <h2>Interruptor Principal / Tablero</h2>
      <img src="/assets/panel.svg" alt="Tablero referencia" style={{ maxWidth: 360, marginBottom: 12 }} />
      <PanelForm onCalc={onCalc} />
    </div>
  )
}
