import { cableSizingLocal, conduitFillLocal, trayWidthLocal, panelMainBreakerLocal } from './calc.js'

console.log('cableSizingLocal example:')
console.log(cableSizingLocal({ power_kW: 10, voltage_V: 230, phases: 1, length_m: 10, tables: { ampacity: { Cu: { PVC: [ { section_mm2: 2.5, ampacity: 20 }, { section_mm2: 4, ampacity: 30 }, { section_mm2: 6, ampacity: 37 } ] } } } }))

console.log('conduitFillLocal example:')
console.log(conduitFillLocal({ conductors: [{ area_mm2: 10, qty: 3 }], conduit_series: 'EMT', length_m: 20, tables: { series: { EMT: [ { nominal_mm: 20, internal_area_mm2: 200 }, { nominal_mm: 25, internal_area_mm2: 400 } ] } } }))

console.log('trayWidthLocal example:')
console.log(trayWidthLocal({ cables: [{ diameter_mm: 10, qty: 5 }], fill_factor: 0.4, length_m: 12 }))

console.log('panelMainBreakerLocal example:')
console.log(panelMainBreakerLocal({ branch_breakers: [{ rating_A: 40 }, { rating_A: 63 }], simultaneity: 0.6 }))
