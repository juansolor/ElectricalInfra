import React, { useState } from 'react';
import { Box, Button, Grid, TextField, Typography } from '@mui/material';

export default function PanelForm({ onCalc }) {
  const [breakers, setBreakers] = useState([{ rating_A: 40 }, { rating_A: 63 }, { rating_A: 32 }]);
  const [sim, setSim] = useState(0.6);

  const add = () => setBreakers((b) => [...b, { rating_A: 20 }]);
  const update = (i, val) => setBreakers((b) => b.map((row, idx) => (idx === i ? { rating_A: Number(val) } : row)));

  return (
    <Box sx={{ border: '1px solid #ddd', borderRadius: 2, p: 3, position: 'relative' }}>
      <Box sx={{ position: 'absolute', right: 16, top: 16, width: 180 }}>
        <img src="/assets/panel.svg" alt="Referencia panel" style={{ width: '100%' }} />
      </Box>

      <Typography variant="h5" gutterBottom>
        Tablero · Interruptor Principal
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Ingresa las ramas y la simultaneidad para dimensionar el interruptor principal.
      </Typography>

      {breakers.map((b, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 8 }}>
          <TextField label={`Rama A ${i + 1}`} type="number" value={b.rating_A} onChange={(e)=>update(i, e.target.value)} />
        </div>
      ))}
      <Button onClick={add} sx={{ mt: 1 }} variant="outlined">+ Rama</Button>
      <div style={{ marginTop: 8 }}>
        <TextField label="Simultaneidad" type="number" step="0.05" value={sim} onChange={(e)=>setSim(Number(e.target.value))} />
      </div>
      <Button variant="contained" sx={{ mt: 2 }} onClick={() => onCalc('/api/calc/panel', { branch_breakers: breakers, simultaneity: sim })}>Calcular Principal</Button>
    </Box>
  );
}
