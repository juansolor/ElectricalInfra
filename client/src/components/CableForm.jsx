import React, { useState } from 'react';
import { Box, Grid, TextField, Button, MenuItem, Typography, Paper } from '@mui/material';

export default function CableForm({ onCalc }) {
  const [state, setState] = useState({
    power_kW: 15,
    voltage_V: 380,
    phases: 3,
    pf: 0.92,
    efficiency: 0.92,
    material: 'Cu',
    insulation: 'PVC',
    ambient_C: 30
  });

  const update = (e) => {
    setState((s) => ({
      ...s,
      [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value
    }));
  };

  return (
    <Paper elevation={3} sx={{ padding: 2, borderRadius: 2, position: 'relative' }}>
      <Box sx={{ position: 'absolute', right: 16, top: 16, width: 180 }}>
        <img src="/assets/cable.svg" alt="Referencia cable" style={{ width: '100%' }} />
      </Box>

      <Typography variant="h6" gutterBottom>
        Dimensionamiento de Cable
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Calcula sección de conductor según potencia, tensión y factores de corrección.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Potencia kW"
            name="power_kW"
            type="number"
            step="0.1"
            value={state.power_kW}
            onChange={update}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Tensión V"
            name="voltage_V"
            type="number"
            value={state.voltage_V}
            onChange={update}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Fases"
            name="phases"
            type="number"
            value={state.phases}
            onChange={update}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="FP"
            name="pf"
            type="number"
            step="0.01"
            value={state.pf}
            onChange={update}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Eficiencia"
            name="efficiency"
            type="number"
            step="0.01"
            value={state.efficiency}
            onChange={update}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Ambiente °C"
            name="ambient_C"
            type="number"
            value={state.ambient_C}
            onChange={update}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            select
            label="Material"
            name="material"
            value={state.material}
            onChange={update}
            fullWidth
          >
            <MenuItem value="Cu">Cobre (Cu)</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            select
            label="Aislamiento"
            name="insulation"
            value={state.insulation}
            onChange={update}
            fullWidth
          >
            <MenuItem value="PVC">PVC</MenuItem>
          </TextField>
        </Grid>
      </Grid>
      <Box mt={2}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => onCalc('/api/calc/cable', state)}
        >
          Calcular Cable
        </Button>
      </Box>
    </Paper>
  );
}
