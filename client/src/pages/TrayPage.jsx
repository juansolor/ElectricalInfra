import React from 'react'
import TrayForm from '../components/TrayForm.jsx'

export default function TrayPage({ onCalc }) {
  return (
    <div>
      <h2>Bandejas portacables</h2>
      <img src="/assets/tray.svg" alt="Bandeja referencia" style={{ maxWidth: 360, marginBottom: 12 }} />
      <TrayForm onCalc={onCalc} />
    </div>
  )
}
