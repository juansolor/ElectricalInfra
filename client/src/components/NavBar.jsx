import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';

export default function NavBar() {
  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6" component="div">
          Infra Eléctrica
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Link component={RouterLink} to="/" color="inherit" underline="none">Inicio</Link>
          <Link component={RouterLink} to="/cable" color="inherit" underline="none">Cables</Link>
          <Link component={RouterLink} to="/conduit" color="inherit" underline="none">Tuberías</Link>
          <Link component={RouterLink} to="/tray" color="inherit" underline="none">Bandejas</Link>
          <Link component={RouterLink} to="/panel" color="inherit" underline="none">Tablero</Link>
          <Link component={RouterLink} to="/bom" color="inherit" underline="none">BOM</Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
