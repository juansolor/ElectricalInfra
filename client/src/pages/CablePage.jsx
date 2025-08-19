import React from 'react'
import CableForm from '../components/CableForm.jsx'

export default function CablePage({ onCalc }) {
  return (
    <div>
      <h2>Cálculo de Cables</h2>
      <img src="/assets/cable.svg" alt="Cable referencia" style={{ maxWidth: 320, marginBottom: 12 }} />
      <CableForm onCalc={onCalc} />
    </div>
  )
}
