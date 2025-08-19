import { utils, writeFile } from 'xlsx'
import jsPDF from 'jspdf'

export function exportToXLSX(data, filename = 'export.xlsx') {
  // data: object where keys may be arrays to export as sheets
  const wb = { Sheets: {}, SheetNames: [] }

  if (Array.isArray(data)) {
    const ws = utils.json_to_sheet(data)
    wb.SheetNames.push('Sheet1')
    wb.Sheets['Sheet1'] = ws
  } else if (typeof data === 'object' && data !== null) {
    // put top-level arrays as sheets, else create a summary sheet
    let added = false
    Object.entries(data).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        wb.SheetNames.push(k)
        wb.Sheets[k] = utils.json_to_sheet(v)
        added = true
      }
    })
    if (!added) {
      // convert object to single-row table
      const rows = [data]
      wb.SheetNames.push('Summary')
      wb.Sheets['Summary'] = utils.json_to_sheet(rows)
    }
  } else {
    // fallback single cell
    const ws = utils.json_to_sheet([{ value: String(data) }])
    wb.SheetNames.push('Sheet1')
    wb.Sheets['Sheet1'] = ws
  }

  writeFile(wb, filename)
}

export function exportToPDF(data, title = 'Memoria de cálculo') {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const margin = 40
  let y = 40
  doc.setFontSize(14)
  doc.text(title, margin, y)
  y += 20
  doc.setFontSize(10)

  function printLine(text) {
    const lines = doc.splitTextToSize(text, 520)
    doc.text(lines, margin, y)
    y += lines.length * 12
    if (y > 750) {
      doc.addPage()
      y = 40
    }
  }

  if (Array.isArray(data)) {
    // render table-like
    data.forEach((row, i) => printLine(JSON.stringify(row)))
  } else if (typeof data === 'object' && data !== null) {
    // print summary keys
    Object.entries(data).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        printLine(`${k}:`)
        v.forEach((r) => printLine('  ' + JSON.stringify(r)))
      } else {
        printLine(`${k}: ${JSON.stringify(v)}`)
      }
    })
  } else {
    printLine(String(data))
  }

  doc.save(`${title.replace(/[^a-z0-9]/gi, '_')}.pdf`)
}
