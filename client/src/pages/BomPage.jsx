import React, { useEffect, useState } from 'react'
import { Box, Button, Table, TableBody, TableCell, TableHead, TableRow, Typography, TextField, IconButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { exportToXLSX, exportToPDF } from '../lib/export.js'

function flattenBomList(bomList) {
  const items = []
  bomList.forEach(entry => {
    (entry.items || []).forEach(item => {
      items.push({ ...item, source: entry.source || '' })
    })
  })
  return items
}

function buildMergeKey(item) {
  // prioritize common identifying fields per category
  const keys = ['section_mm2', 'diameter_mm', 'nominal_mm', 'rating_A', 'description', 'series']
  const parts = [item.category]
  keys.forEach(k => {
    if (item[k] !== undefined && item[k] !== null) parts.push(`${k}=${item[k]}`)
  })
  // fallback include all other scalar props excluding qty/length
  Object.entries(item).forEach(([k,v])=>{
    if (!parts.some(p=>p.startsWith(k+"=")) && !['qty','qty_m','length_m','category','source'].includes(k) && (typeof v === 'string' || typeof v === 'number')) {
      parts.push(`${k}=${v}`)
    }
  })
  return parts.join('|')
}

function consolidate(bomList) {
  // produce flat items
  const flat = flattenBomList(bomList)
  return flat.map(it => ({ ...it, qty_m: it.length_m || it.qty_m || it.qty || 0 }))
}

function mergeSimilarItems(items) {
  const map = {}
  items.forEach(it => {
    const key = buildMergeKey(it)
    if (!map[key]) map[key] = { ...it }
    else {
      map[key].qty_m = (map[key].qty_m || 0) + (it.qty_m || 0)
    }
  })
  return Object.values(map)
}

export default function BomPage({ bomList, setBomList }) {
  const [items, setItems] = useState(consolidate(bomList))

  useEffect(() => setItems(consolidate(bomList)), [bomList])

  const handleExport = () => exportToXLSX(items, 'bom_consolidado.xlsx')
  const handleExportPdf = () => exportToPDF(items, 'bom_consolidado')
  const handleClear = () => setBomList([])

  const handleMerge = () => setItems(prev => mergeSimilarItems(prev))
  const handleSave = () => {
    // save consolidated as single entry source
    setBomList([{ source: 'consolidated', items }])
  }

  const updateQty = (idx, val) => {
    const n = Number(val)
    setItems(prev => prev.map((it,i)=> i===idx ? { ...it, qty_m: isNaN(n)? 0 : n } : it))
  }

  const removeRow = (idx) => setItems(prev => prev.filter((_,i)=>i!==idx))

  return (
    <Box>
      <Typography variant="h5">Lista de Materiales (Consolidado)</Typography>
      <Box sx={{ my: 2 }}>
        <Button variant="contained" onClick={handleExport} sx={{ mr: 1 }}>Exportar XLSX</Button>
        <Button variant="outlined" onClick={handleExportPdf} sx={{ mr: 1 }}>Exportar PDF</Button>
        <Button variant="outlined" onClick={handleMerge} sx={{ mr: 1 }}>Merge similares</Button>
        <Button variant="contained" color="success" onClick={handleSave} sx={{ mr: 1 }}>Guardar consolidado</Button>
        <Button color="error" onClick={handleClear}>Limpiar</Button>
      </Box>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Categoria</TableCell>
            <TableCell>Detalle</TableCell>
            <TableCell>Cantidad (m/un)</TableCell>
            <TableCell>Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((it, i) => (
            <TableRow key={i}>
              <TableCell>{it.category}</TableCell>
              <TableCell style={{ maxWidth: 480, whiteSpace: 'pre-wrap' }}>{JSON.stringify(it, null, 2)}</TableCell>
              <TableCell>
                <TextField size="small" value={it.qty_m} onChange={(e)=>updateQty(i, e.target.value)} type="number" />
              </TableCell>
              <TableCell>
                <IconButton onClick={()=>removeRow(i)}><DeleteIcon /></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  )
}
