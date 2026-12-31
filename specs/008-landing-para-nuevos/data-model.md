# Data model: contenido de la página

No hay base de datos. Todo vive en `src/content/landing.ts`. Los textos exactos están en el [contrato de mensaje](./spec.md#contrato-de-mensaje).

| Clave | Contenido | Reglas |
|---|---|---|
| `URLS.install` | Ficha de Google Play | Un solo destino para los 4 botones (FR-009). WhatsApp queda solo para "Contacto" |
| `URLS.plans` | almaceo.cl/planes | "Ver planes" y Fundador |
| `meta` | Título, descripción, texto alternativo de la imagen | La descripción es la bajada del hero |
| `hero` | Etiqueta, título, bajada, botones, nota | La primera frase de la bajada dice "app Android", "stock" y "pyme" |
| `tryIt` (nuevo) | Título, 3 pasos, remate | Sin campos ni botones |
| `problems` | Título, introducción, 3 pares | Cambian título y textos |
| `attributes` (reemplaza `credibility`) | Título y 4 atributos con texto | "Suma a tu equipo" dice "2 usuarios" |
| `month` (reemplaza `webPanel`) | Título, 3 puntos, cierre, botón | Dice "30 días", "sin tarjeta" y "1 bodega" |
| `useCases` | 10 rubros: nombre, situación, solución | `situation` se quita en los 10 o en ninguno |
| `founder` (nuevo) | `active`, título, 3 puntos, condición, botón | Con `active` en `false` no se dibuja nada |
| `faq` | 7 preguntas | Sale la del lector; entra la del mes gratis |
| `finalCta` | Título, botón, nota | |

Único estado: `founder.active` (`true` → `false` cuando se agotan los 100 cupos).
