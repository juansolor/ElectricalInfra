import { describe, it, expect } from 'vitest'
import { cableSizingLocal, conduitFillLocal, trayWidthLocal, panelMainBreakerLocal } from './calc'

describe('calc local functions', () => {
  it('selects a cable for small load', () => {
    const res = cableSizingLocal({ power_kW: 1, voltage_V: 400, phases: 3, pf: 0.92, efficiency: 0.92, material: 'Cu', insulation: 'PVC', ambient_C: 30, tables: { ampacity: { Cu: { PVC: [ { section_mm2: 2.5, ampacity: 21 }, { section_mm2: 4, ampacity: 28 } ] } } } })
    expect(res.current_A).toBeGreaterThan(0)
    expect(res.selected_section_mm2).toBeDefined()
  })

  it('calculates conduit fill', () => {
    const res = conduitFillLocal({ conductors: [ { area_mm2: 10, qty: 2 } ], conduit_series: 'EMT', tables: { series: { EMT: [ { nominal_mm: 20, internal_area_mm2: 235 } ] } } })
    expect(res.total_conductors_area_mm2).toBeGreaterThan(0)
    expect(res.selected).toBeDefined()
  })

  it('provides tray width suggestion', () => {
    const res = trayWidthLocal({ cables: [ { diameter_mm: 10, qty: 4 } ], fill_factor: 0.4 })
    expect(res.suggested_width_mm).toBeGreaterThan(0)
  })

  it('estimates panel main breaker', () => {
    const res = panelMainBreakerLocal({ branch_breakers: [ { rating_A: 16 }, { rating_A: 20 } ], simultaneity: 0.6 })
    expect(res.estimated_main_breaker_A).toBeGreaterThan(0)
  })
})
