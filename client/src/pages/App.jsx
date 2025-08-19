import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from '../components/NavBar.jsx'
import CablePage from './CablePage.jsx'
import ConduitPage from './ConduitPage.jsx'
import TrayPage from './TrayPage.jsx'
import PanelPage from './PanelPage.jsx'
import ResultPanel from '../components/ResultPanel.jsx'
import BomPage from './BomPage.jsx'

export default function App() {
  const [result, setResult] = useState(null)
  const [endpoint, setEndpoint] = useState('')
  const [bomList, setBomList] = useState([])
  const API = import.meta.env.VITE_API || 'http://localhost:4000'
  const USE_LOCAL = import.meta.env.VITE_USE_LOCAL === 'true'

  const localCalcRef = React.useRef(null)
  const sqliteRef = React.useRef(null)

  const onCalc = async (path, payload) => {
    setEndpoint(path)
    setResult(null)
    if (USE_LOCAL) {
      if (!localCalcRef.current) localCalcRef.current = await import('../lib/calc.js')
      const calc = localCalcRef.current
      try {
        if (path.includes('cable')) {
          const tables = await loadTables()
          setResult(calc.cableSizingLocal({ ...payload, tables }))
          return
        }
        if (path.includes('conduit')) {
          const tables = await loadTables()
          setResult(calc.conduitFillLocal({ ...payload, tables: tables.conduits }))
          return
        }
        if (path.includes('tray')) {
          setResult(calc.trayWidthLocal(payload))
          return
        }
        if (path.includes('panel')) {
          setResult(calc.panelMainBreakerLocal(payload))
          return
        }
      } catch (e) {
        setResult({ error: e.message })
      }
    }
    const res = await fetch(`${API}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    const data = await res.json()
    setResult(data)
  }

  async function loadTables() {
    if (!sqliteRef.current) {
      try {
        const loader = await import('../lib/sqliteLoader.js')
        await loader.initDatabase('/standards.db')
        sqliteRef.current = loader
      } catch (e) {
        sqliteRef.current = null
      }
    }
    if (sqliteRef.current) {
      const cables = { ampacity: { Cu: { PVC: [] } } }
      const rows = sqliteRef.current.query('SELECT section_mm2, ampacity FROM cables ORDER BY section_mm2')
      rows.forEach(r => cables.ampacity.Cu.PVC.push({ section_mm2: Number(r.section_mm2), ampacity: Number(r.ampacity) }))
      const conduits = { series: { EMT: [] } }
      const crows = sqliteRef.current.query('SELECT nominal_mm, internal_area_mm2 FROM conduits ORDER BY nominal_mm')
      crows.forEach(r => conduits.series.EMT.push({ nominal_mm: Number(r.nominal_mm), internal_area_mm2: Number(r.internal_area_mm2) }))
      return { cables, conduits }
    }
    const std = await import('../data/standards.json')
    return std.default || std
  }

  const addBom = (bom, source = '') => {
    // flatten bom into items with type, key and qty (per length)
    const items = []
    if (!bom) return
    Object.entries(bom).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        v.forEach(entry => items.push({ category: k, ...entry }))
      }
    })
    setBomList((b) => [...b, { source, items }])
  }

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <NavBar />
      <main style={{ padding: 16, maxWidth: 1000, margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<div><h1>Infra Eléctrica · Calculadora</h1><p>Selecciona una sección en el menú.</p></div>} />
          <Route path="/cable" element={<CablePage onCalc={onCalc} />} />
          <Route path="/conduit" element={<ConduitPage onCalc={onCalc} />} />
          <Route path="/tray" element={<TrayPage onCalc={onCalc} />} />
          <Route path="/panel" element={<PanelPage onCalc={onCalc} />} />
          <Route path="/bom" element={<BomPage bomList={bomList} setBomList={setBomList} />} />
        </Routes>

        <ResultPanel endpoint={endpoint} result={result} onAddBom={addBom} />

      </main>
    </div>
  )
}
