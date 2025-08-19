// Utility to load a sqlite db file from public/ using sql.js
import initSqlJs from 'sql.js';

let SQL = null;
let db = null;

export async function initDatabase(dbUrl = '/standards.db') {
  if (!SQL) {
    SQL = await initSqlJs({ locateFile: file => `/node_modules/sql.js/dist/${file}` });
  }
  const res = await fetch(dbUrl);
  const buffer = await res.arrayBuffer();
  db = new SQL.Database(new Uint8Array(buffer));
  return db;
}

export function query(sql, params = []) {
  if (!db) throw new Error('Database not initialized. Call initDatabase first.');
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

export function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}
