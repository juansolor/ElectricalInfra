Generar la base de datos SQLite `standards.db` desde `standards.json`:

1. Instalar dependencias (en `server/`):

```powershell
cd server
npm install sqlite3 sqlite
```

2. Ejecutar el script:

```powershell
node json_to_sqlite.js
```

El script generará `server/src/data/standards.db`.

Copia `server/src/data/standards.db` a `client/public/standards.db` para que el frontend pueda cargarlo con `sql.js`.
