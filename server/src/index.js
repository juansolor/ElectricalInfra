import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { cableSizing } from './calc/cable.js';
import { conduitFill } from './calc/conduit.js';
import { trayWidth } from './calc/tray.js';
import { panelMainBreaker } from './calc/panel.js';

// Load standards.json using fs to avoid import assertion syntax issues on some Node versions
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const standardsPath = path.join(__dirname, 'data', 'standards.json');
const standards = JSON.parse(fs.readFileSync(standardsPath, 'utf8'));

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Electrical Infra Server up' });
});

app.post('/api/calc/cable', (req, res) => {
  const { power_kW, voltage_V, phases = 3, pf = 0.92, efficiency = 0.92, system = 'TN', material = 'Cu', insulation = 'PVC', ambient_C = 30 } = req.body || {};
  try {
    const result = cableSizing({ power_kW, voltage_V, phases, pf, efficiency, system, material, insulation, ambient_C, tables: standards.cables });
    res.json(result);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post('/api/calc/conduit-fill', (req, res) => {
  const { conductors = [], conduit_series = 'EMT' } = req.body || {};
  try {
    const result = conduitFill({ conductors, conduit_series, tables: standards.conduits });
    res.json(result);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post('/api/calc/tray', (req, res) => {
  const { cables = [], fill_factor = 0.4 } = req.body || {};
  try {
    const result = trayWidth({ cables, fill_factor, tables: standards.cables });
    res.json(result);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post('/api/calc/panel', (req, res) => {
  const { branch_breakers = [], simultaneity = 0.6 } = req.body || {};
  try {
    const result = panelMainBreaker({ branch_breakers, simultaneity });
    res.json(result);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
