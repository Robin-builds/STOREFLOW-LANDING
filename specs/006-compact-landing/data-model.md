# Data Model: contenido comprimido

Sin datos nuevos. Cambios en `src/content/landing.ts`:

| Contenido | Antes | Después |
|---|---|---|
| Dolores y resultados | `problems.items` (3) y `benefits.items` (3) | `problems.items` (3 pares) |
| Credibilidad | ícono, título y descripción | ícono y título |
| Cómo funciona, rubros | con introducción | sin introducción |
| Contadores | título, párrafo y 3 razones | título y 3 razones |
| Cierre | título, bajada, botón y nota | título, botón y nota |
| Accesibilidad y pie | `themeToggle`, `themeLabel` | eliminados |

## Par

| Campo | Regla |
|---|---|
| `pain` | Ícono, título y descripción del dolor, literales de la spec 005 |
| `result` | Ícono, título y descripción del resultado, literales de la spec 005 |
| Posición | 1 cuánto tienes, 2 qué reponer, 3 qué pasó. Exactamente 3 (FR-004) |

Un par es un solo objeto: no se puede mostrar un dolor sin su resultado ni desordenarlos por separado.
