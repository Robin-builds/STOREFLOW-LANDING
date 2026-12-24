# Data Model: contenido de la landing

No hay datos de usuario ni almacenamiento. El "modelo" es la forma del contenido en
`src/content/landing.ts`, que los componentes reciben por import (Principio III). Solo se listan los cambios
respecto de la spec 004.

## Tipos que cambian

| Tipo | Cambio | Motivo |
|------|--------|--------|
| `Faq` | `{ question; answer; link?: Cta }` | FR-016: la pregunta de costo enlaza a Planes |
| `Item` | Sin cambio de campos | Los dolores, resultados, pasos, rubros y credibilidad siguen usando `icon`, `title`, `description` |
| `HeroScreens` | Sin cambio | Sigue admitiendo 4, 5 o 6 pantallas; se usan 5 |

## Entidades de contenido

### Pilar (conceptual; no es un tipo nuevo)

Une un dolor, un resultado y la función que lo sostiene. Es lo que hace testeable FR-002 y FR-003.

| Campo | Descripción | Regla |
|-------|-------------|-------|
| `n` | 1, 2 o 3 | Orden fijo de la tabla de Propuesta de valor |
| Dolor | Tarjeta de `problems.items[n-1]` | Exactamente 3 (FR-002) |
| Resultado | Tarjeta de `benefits.items[n-1]` | Exactamente 3, mismo orden (FR-002) |
| Función | Texto en el resultado: "stock", "mínimo", "historial" | Debe estar en Free (FR-003) |

En el HTML cada tarjeta lleva `data-pillar="n"` (ver [contracts/landing-content.md](./contracts/landing-content.md)).

### Rubro

| Campo | Descripción | Regla |
|-------|-------------|-------|
| `title` | Minimarket, Ferretería, Distribuidora, Bodega | 4 tarjetas (US-3) |
| `description` | Una situación del rubro (texto del contrato) | Sin funciones de pago |
| Pilar | 2, 1, 3, 1 respectivamente | Atributo `data-pillar` |

### Destino (`URLS`)

| Clave | Valor | Requisito |
|-------|-------|-----------|
| `site` | `https://conoce.almaceo.cl` | FR-020 (A-3) |
| `googlePlay` | `https://play.google.com/store/apps/details?id=cl.almaceo.app` | FR-012 |
| `whatsappNumber` | `56957596588` | FR-014, S-3 |
| `whatsappContador` / `whatsappGeneral` | `wa.me/56957596588?text=…` nombrando Almaceo | FR-014 |
| `dashboard` | `https://almaceo.cl/dashboard` | FR-015 |
| `plans` | `https://almaceo.cl/planes` | FR-016 |
| `privacyPolicy` | Por confirmar (A-4); hoy `https://almaceo.cl/privacidad` responde 404 | FR-017 |

Se eliminan `chileapps` y `webAppLogin`.

### Captura del hero

5 entradas, mismo tipo `HeroScreen`. Condiciones por captura (FR-019): app Almaceo vigente, cuenta Free, sin
la marca antigua, sin función de pago visible. El `alt` describe solo lo que se ve.

| # | Archivo | Pilar que ilustra |
|---|---------|-------------------|
| 1 | `productos.png` | 1 |
| 2 | `escanear.png` | (cómo funciona) |
| 3 | `registrar-salida.png` | 1 |
| 4 | `stock-bajo.png` | 2 |
| 5 | `historial-movimientos.png` | 3 |

Variantes oscuras opcionales con la convención `x-oscuro.png`. Se elimina `bodega.png`.

## Relaciones y validaciones

- 3 dolores ↔ 3 resultados por `data-pillar` (SC-002).
- Todo bloque que mencione más de una bodega, equipo/roles, panel web, Excel o lotes/vencimiento contiene
  "En planes pagados" (SC-004). Hoy solo la pregunta de FAQ sobre bodegas y usuarios cumple esa condición.
- `testimonials.items` queda vacío; vacío = sección oculta sin espacio (caso borde).
- Prohibidos en todo el HTML: montos (`$`, "CLP", "pesos"), "quién", "Excel" fuera de un bloque "En planes
  pagados", y las marcas antiguas (SC-006, SC-014). Lista exacta en el contrato de verificación.
