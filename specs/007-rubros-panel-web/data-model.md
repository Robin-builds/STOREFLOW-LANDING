# Data Model: rubros y panel web

Cambios en `src/content/landing.ts`:

| Contenido | Antes | Después |
|---|---|---|
| `useCases.items` | 4 rubros con `description` | 6 rubros con `situation` y `description` |
| `accountants` | bloque completo | eliminado |
| `webPanel` | no existía | `label`, `title` y 2 funciones |
| `URLS.dashboard` | panel web | reemplazado por `URLS.website` (`https://almaceo.cl`) |
| `URLS.whatsappContador` | mensaje para contadores | eliminado |

## Rubro

| Campo | Regla |
|---|---|
| `title` | Uno de los 6 del contrato, en ese orden |
| `situation` | Una línea, máximo 34 caracteres (cabe a 360 px) |
| `description` | Qué se hace con Almaceo. Solo funciones de Free |
| `pillar` | 1 cuánto tienes, 2 qué reponer, 3 qué pasó |
| `icon` | Distinto en cada rubro |

## Panel web

| Campo | Regla |
|---|---|
| `label` | "En planes pagados", siempre visible en el bloque |
| `title` | "También desde el computador" |
| `items` | Exactamente 2: Carga masiva y Descarga |
