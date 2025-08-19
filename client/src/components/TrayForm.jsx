import React, { useState } from 'react';
import { Box, Grid, TextField, Button, Typography, Paper, IconButton } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

export default function TrayForm({ onCalc }) {
  const [cables, setCables] = useState([{ diameter_mm: 12, qty: 10 }]);
  const [fill, setFill] = useState(0.4);

  const add = () => setCables((c) => [...c, { diameter_mm: 8, qty: 5 }]);
  const update = (i, key, val) =>
    setCables((c) => c.map((row, idx) => (idx === i ? { ...row, [key]: Number(val) } : row)));

  return (
    <Paper elevation={3} sx={{ padding: 2, borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom>
        Bandeja Portacables
      </Typography>
      {cables.map((c, i) => (
        <Grid container spacing={2} key={i}>
          <Grid item xs={6} sm={4}>
            <TextField
              label="Ø mm"
              type="number"
              value={c.diameter_mm}
              onChange={(e) => update(i, 'diameter_mm', e.target.value)}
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
          Añadir Cable
        </Typography>
      </Box>
      <Box mt={2}>
        <TextField
          label="Factor de Llenado"
          type="number"
          step="0.05"
          value={fill}
          onChange={(e) => setFill(Number(e.target.value))}
          fullWidth
        />
      </Box>
      <Box mt={2}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => onCalc('/api/calc/tray', { cables, fill_factor: fill })}
        >
          Calcular Bandeja
        </Button>
      </Box>
    </Paper>
  );
}
