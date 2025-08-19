// Script para convertir standards.json a standards.db (SQLite)
// Ejecuta: npm install sqlite3
// Luego: node json_to_sqlite.js

import fs from 'fs';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

async function main() {
  const standards = JSON.parse(fs.readFileSync(new URL('./src/data/standards.json', import.meta.url)));
  const db = await open({
    filename: new URL('./src/data/standards.db', import.meta.url).pathname,
    driver: sqlite3.Database
  });

  // Cables
  await db.exec(`DROP TABLE IF EXISTS cables`);
  await db.exec(`CREATE TABLE cables (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    section_mm2 REAL,
    ampacity REAL,
    material TEXT,
    insulation TEXT
  )`);
  const cableStmt = await db.prepare(`INSERT INTO cables (section_mm2, ampacity, material, insulation) VALUES (?, ?, ?, ?)`);
  // standards.cables.ampacity.Cu.PVC -> array
  const ampacityTables = standards.cables?.ampacity || {};
  for (const material of Object.keys(ampacityTables)) {
    const insulations = ampacityTables[material] || {};
    for (const insulation of Object.keys(insulations)) {
      const rows = insulations[insulation] || [];
      for (const r of rows) {
        await cableStmt.run(r.section_mm2, r.ampacity, material, insulation);
      }
    }
  }
  await cableStmt.finalize();

  // Conduits
  await db.exec(`DROP TABLE IF EXISTS conduits`);
  await db.exec(`CREATE TABLE conduits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    series TEXT,
    nominal_mm REAL,
    internal_area_mm2 REAL
  )`);
  const conduitStmt = await db.prepare(`INSERT INTO conduits (series, nominal_mm, internal_area_mm2) VALUES (?, ?, ?)`);
  const series = standards.conduits?.series || {};
  for (const sName of Object.keys(series)) {
    const items = series[sName] || [];
    for (const it of items) {
      await conduitStmt.run(sName, it.nominal_mm, it.internal_area_mm2);
    }
  }
  await conduitStmt.finalize();

  // Puedes agregar más tablas aquí según standards.json

  await db.close();
  console.log('Base de datos standards.db creada correctamente.');
}

main().catch(console.error);
