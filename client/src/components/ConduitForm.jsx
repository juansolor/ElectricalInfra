import React, { useState } from 'react';
import { Box, Grid, TextField, Button, MenuItem, Typography, Paper, IconButton } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

export default function ConduitForm({ onCalc }) {
  const [conductors, setConductors] = useState([{ area_mm2: 50, qty: 3 }]);
  const [series, setSeries] = useState('EMT');

  const add = () => setConductors((c) => [...c, { area_mm2: 10, qty: 1 }]);
  const update = (i, key, val) =>
    setConductors((c) => c.map((row, idx) => (idx === i ? { ...row, [key]: Number(val) } : row)));

  return (
    <Paper elevation={3} sx={{ padding: 2, borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom>
        Llenado de Tubería
      </Typography>
      {conductors.map((c, i) => (
        <Grid container spacing={2} key={i}>
          <Grid item xs={6} sm={4}>
            <TextField
              label="Área mm²"
              type="number"
              value={c.area_mm2}
              onChange={(e) => update(i, 'area_mm2', e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6} sm={4}>
            <TextField
              label="Cantidad"
              type="number"
              value={c.qty}
              onChange={(e) => update(i, 'qty', e.target.value)}
              fullWidth
            />
          </Grid>
        </Grid>
      ))}
      <Box mt={2} display="flex" alignItems="center">
        <IconButton color="primary" onClick={add}>
          <AddCircleOutlineIcon />
        </IconButton>
        <Typography variant="body2" ml={1}>
          Añadir Conductor
        </Typography>
      </Box>
      <Box mt={2}>
        <TextField
          select
          label="Serie"
          value={series}
          onChange={(e) => setSeries(e.target.value)}
          fullWidth
        >
          <MenuItem value="EMT">EMT</MenuItem>
        </TextField>
      </Box>
      <Box mt={2}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => onCalc('/api/calc/conduit-fill', { conductors, conduit_series: series })}
        >
          Calcular Tubería
        </Button>
      </Box>
    </Paper>
  );
}
