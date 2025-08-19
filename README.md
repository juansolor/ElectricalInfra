# Infra Eléctrica · Starter (Node.js + React)

Demo base para cálculos de ingeniería eléctrica: cables, tuberías, bandejas y dimensionamiento del interruptor principal.

## Fases del Proyecto

### Fase 1 – Mejorar cálculos eléctricos

#### Caída de tensión
- **Entrada:**
  - Longitud del circuito (m)
  - Corriente (A)
  - Resistividad (ρ) del material

- **Fórmulas:**
  - Monofásico (1Φ):
    ```
    ΔV = 2 · L · I · ρ / S
    ```
  - Trifásico (3Φ):
    ```
    ΔV = √3 · L · I · ρ / S
    ```

- **Salida:**
  - ΔV en voltios
  - Porcentaje sobre tensión nominal

#### Selección de protección (disyuntores)
- Agregar tabla con curvas típicas (B, C, D).
- Dimensionar automáticamente el breaker más próximo.

#### Factores de corrección adicionales
- Agrupamiento de cables.
- Temperatura ambiente según norma.

**Estado:** Completado.

---

### Fase 2 – Generación de materiales (BOM – Bill of Materials)

- Generar lista automática de:
  - **Cables:** tipo, sección, cantidad, longitud.
  - **Tuberías:** diámetro, cantidad, longitud.
  - **Bandejas:** ancho, cantidad, longitud.
  - **Breakers:** ratings calculados.

#### Exportación
- PDF con memoria de cálculo (usando pdfkit o reportlab).
- Excel (xlsx) con lista de materiales.

**Estado:** En progreso.

---

### Fase 3 – Layout de infraestructura

- **Ingreso de dimensiones:**
  - Salas, oficinas, talleres.
  - Formulario en React para dibujar rectángulos de salas (p. ej. 10m x 8m).

- **Posicionamiento visual:**
  - Arrastrar y soltar (Drag & Drop) de bandejas, tableros, tuberías.
  - Usar React Konva o SVG interactivo.

- **Cálculo automático:**
  - Longitudes según las trayectorias dibujadas.

**Estado:** Pendiente.

---

### Fase 4 – Gestión de proyectos

- Autenticación de usuarios (JWT en Node.js).
- Guardar proyectos en base de datos (PostgreSQL o MongoDB).
- Historial de cálculos y versiones de memoria.

**Estado:** Pendiente.

---

### Fase 5 – Plus de ingeniería

- Selección de norma aplicable (ABNT, IEC, NEC).
- Simulación de carga con perfiles horarios.
- Generación automática de unifilares eléctricos (SVG).

**Estado:** Pendiente.

---

## Cómo ejecutar

```bash
# Terminal 1
cd server
npm i
npm run dev
# Servidor en http://localhost:4000

# Terminal 2
cd client
npm i
npm run dev
# Frontend en http://localhost:5173
```

Para producción, configura `VITE_API` en el cliente si tu API está en otra URL.

## Endpoints del backend

- `POST /api/calc/cable` → { power_kW, voltage_V, phases, pf, efficiency, material, insulation, ambient_C }
- `POST /api/calc/conduit-fill` → { conductors:[{area_mm2, qty}], conduit_series }
- `POST /api/calc/tray` → { cables:[{diameter_mm, qty}], fill_factor }
- `POST /api/calc/panel` → { branch_breakers:[{rating_A}], simultaneity }

> Las tablas incluidas son de ejemplo. Debes reemplazarlas por tu norma (ABNT NBR 5410/14039/IEC/NEC) y validar con ingeniería.

## Próximos pasos sugeridos

- Añadir selección de norma (ABNT/IEC/NEC) y tablas completas.
- Considerar caída de tensión, temperatura de agrupamiento, método de instalación (entubado/bandeja/enterrado).
- Soportar 1φ y 3φ con/ sin neutro, y armónicos.
- Generar memoria de cálculo y lista de materiales (PDF/Excel).
- Módulo de layout: ingreso de dimensiones de salas/oficinas/talleres y posicionamiento de bandejas/soportes.
- Autenticación y guardado de proyectos.
