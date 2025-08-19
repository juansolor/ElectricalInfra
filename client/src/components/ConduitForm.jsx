import React, { useState } from 'react';
import { Box, Grid, TextField, Button, Typography, Paper } from '@mui/material';

export default function ConduitForm({ onCalc }) {
  const [conductors, setConductors] = useState([{ area_mm2: 10, qty: 3 }]);
  const [series, setSeries] = useState('EMT');

  const add = () => setConductors((c) => [...c, { area_mm2: 6, qty: 2 }]);
  const update = (i, key, val) => setConductors((c) => c.map((r, idx) => (idx === i ? { ...r, [key]: Number(val) } : r)));

  return (
    <Paper elevation={3} sx={{ padding: 2, borderRadius: 2, position: 'relative' }}>
      <Box sx={{ position: 'absolute', right: 16, top: 16, width: 180 }}>
        <img src="/assets/conduit.svg" alt="Referencia tubería" style={{ width: '100%' }} />
      </Box>
      <Typography variant="h6" gutterBottom>
        Revisión de Tuberías
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Verifica el llenado de tuberías según áreas de conductores y series comerciales.
      </Typography>

      {conductors.map((c, i) => (
        <Grid container spacing={2} key={i} sx={{ mb: 1 }}>
          <Grid item xs={6} sm={4}>
            <TextField label="Área mm²" type="number" value={c.area_mm2} onChange={(e) => update(i, 'area_mm2', e.target.value)} fullWidth />
          </Grid>
          <Grid item xs={6} sm={4}>
            <TextField label="Cantidad" type="number" value={c.qty} onChange={(e) => update(i, 'qty', e.target.value)} fullWidth />
          </Grid>
        </Grid>
      ))}

      <Box mt={1}>
        <Button variant="outlined" onClick={add} sx={{ mr: 1 }}>
          + Conductor
        </Button>
        <TextField select label="Serie" value={series} onChange={(e) => setSeries(e.target.value)} sx={{ width: 140 }}>
          <option value="EMT">EMT</option>
        </TextField>
      </Box>

      <Box mt={2}>
        <Button
          variant="contained"
          onClick={() => onCalc('/api/calc/conduit-fill', { conductors, conduit_series: series })}
        >
          Calcular Tubería
        </Button>
      </Box>
    </Paper>
  );
}
