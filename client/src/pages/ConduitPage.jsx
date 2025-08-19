import React from 'react'
import ConduitForm from '../components/ConduitForm.jsx'

export default function ConduitPage({ onCalc }) {
  return (
    <div>
      <h2>Revisión de Tuberías</h2>
      <img src="/assets/conduit.svg" alt="Tubería referencia" style={{ maxWidth: 320, marginBottom: 12 }} />
      <ConduitForm onCalc={onCalc} />
    </div>
  )
}
