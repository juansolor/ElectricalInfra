import React, { useState } from 'react';
import { Box, Button, Grid, TextField, Typography } from '@mui/material';

export default function PanelForm({ onCalc }) {
  const [breakers, setBreakers] = useState([{ rating_A: 40 }, { rating_A: 63 }, { rating_A: 32 }]);
  const [sim, setSim] = useState(0.6);

  const add = () => setBreakers((b) => [...b, { rating_A: 20 }]);
  const update = (i, val) =>
    setBreakers((b) => b.map((row, idx) => (idx === i ? { rating_A: Number(val) } : row)));

  return (
    <Box sx={{ border: '1px solid #ddd', borderRadius: 2, p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Tablero · Interruptor Principal
      </Typography>
      {breakers.map((b, i) => (
        <Grid container spacing={2} key={i} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={6}>
            <TextField
              label={`Rama A ${i + 1}`}
              type="number"
              value={b.rating_A}
              onChange={(e) => update(i, e.target.value)}
              fullWidth
            />
          </Grid>
        </Grid>
      ))}
      <Button variant="outlined" onClick={add} sx={{ mb: 2 }}>
        + Rama
      </Button>
      <Box sx={{ mb: 2 }}>
        <TextField
          label="Simultaneidad"
          type="number"
          step="0.05"
          value={sim}
          onChange={(e) => setSim(Number(e.target.value))}
          fullWidth
        />
      </Box>
      <Button
        variant="contained"
        onClick={() => onCalc('/api/calc/panel', { branch_breakers: breakers, simultaneity: sim })}
      >
        Calcular Principal
      </Button>
    </Box>
  );
}
