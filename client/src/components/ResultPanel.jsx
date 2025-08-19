import React from 'react'
import { Box, Button, Card, CardContent, Typography, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import { exportToXLSX, exportToPDF } from '../lib/export.js'

function renderTable(arr) {
  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          {Object.keys(arr[0] || {}).map((k) => (
            <TableCell key={k}>{k}</TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {arr.map((row, i) => (
          <TableRow key={i}>
            {Object.values(row).map((v, j) => (
              <TableCell key={j}>{String(v)}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default function ResultPanel({ endpoint, result, onAddBom }) {
  if (!result) return null

  const handleXlsx = () => exportToXLSX(result, 'bom_export.xlsx')
  const handlePdf = () => exportToPDF(result, 'memoria_calculo')
  const handleBomXlsx = () => exportToXLSX(result.bom || {}, 'bom_only.xlsx')
  const handleBomPdf = () => exportToPDF(result.bom || {}, 'bom')
  const handleAddBom = () => {
    if (onAddBom) onAddBom(result.bom, endpoint)
  }

  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Resultado {endpoint}</Typography>
          <Box>
            <Button sx={{ mr: 1 }} variant="outlined" onClick={handleXlsx}>Exportar XLSX</Button>
            <Button sx={{ mr: 1 }} variant="outlined" onClick={handlePdf}>Exportar PDF</Button>
            <Button sx={{ mr: 1 }} variant="contained" onClick={handleBomXlsx}>Exportar BOM (XLSX)</Button>
            <Button variant="contained" onClick={handleBomPdf}>Exportar BOM (PDF)</Button>
            <Button sx={{ ml: 1 }} color="secondary" variant="outlined" onClick={handleAddBom}>Agregar a BOM consolidado</Button>
          </Box>
        </Box>

        <Box sx={{ mt: 2 }}>
          {result.bom && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1">Bill of Materials (BOM)</Typography>
              {Object.entries(result.bom).map(([k, v]) => (
                <Box key={k} sx={{ mb: 1 }}>
                  <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>{k}</Typography>
                  {Array.isArray(v) ? renderTable(v) : <pre>{JSON.stringify(v, null, 2)}</pre>}
                </Box>
              ))}
            </Box>
          )}

          {Array.isArray(result) ? (
            renderTable(result)
          ) : typeof result === 'object' ? (
            Object.entries(result).filter(([k]) => k !== 'bom').map(([k, v]) => (
              <Box key={k} sx={{ mb: 2 }}>
                <Typography variant="subtitle1">{k}</Typography>
                {Array.isArray(v) ? renderTable(v) : <pre style={{ background: '#f5f5f5', padding: 8 }}>{JSON.stringify(v, null, 2)}</pre>}
              </Box>
            ))
          ) : (
            <pre>{String(result)}</pre>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}
