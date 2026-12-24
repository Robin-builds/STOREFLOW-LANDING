# Contrato: cambios de la página

Los textos están en el [contrato de mensaje de la spec](../spec.md#contrato-de-mensaje). Lo que no aparece aquí queda igual.

## 1. Orden (`data-section`)

`header`, `hero`, `credibility`, `problems`, `how`, `usecases`, `web`, (`testimonials`), `faq`, `final`, `footer`. Desaparece `accountants`.

## 2. Rubros

| # | Rubro | Ícono | `data-pillar` |
|---|---|---|---|
| 1 | Minimarket | tienda | 2 |
| 2 | Ferretería | herramienta | 1 |
| 3 | Distribuidora | camión | 3 |
| 4 | Bodega | bodega | 1 |
| 5 | Tienda de ropa | camiseta | 1 |
| 6 | Repuestos | engranaje | 1 |

La situación va en 14 px y tono suave (`data-situation`); la solución, en tamaño normal y color principal. 1 columna en celular, 2 desde 640 px y 3 desde 1024 px, siempre con el ícono a la izquierda.

## 3. Panel web

Una tarjeta: "En planes pagados" sobre el título, y las 2 funciones con ícono. En computador, título a la izquierda y funciones a la derecha. Sin botón.

## 4. Destinos

| Enlace | Destino |
|---|---|
| Ingresar (encabezado, hero y pie) | `https://almaceo.cl` |
| Contacto (pie) | WhatsApp de Almaceo, sin cambios |

## 5. Comprobaciones

| SC | Dónde | Cómo |
|---|---|---|
| SC-001 | script | 6 tarjetas con rubro, situación y solución iguales a una lista fija |
| SC-003, SC-005 | script | Textos del bloque y de la pregunta iguales a los del contrato; `web` va después de `usecases` |
| SC-004 | script | 0 coincidencias con `.xlsx`, `automátic` y `masiva` junto a "celular" |
| SC-006 | script | 0 apariciones de "contador" en el HTML |
| SC-007 | script | Destinos exactos; almaceo.cl responde sin error |
| SC-008 | navegador | Largo como en la 006; máximo 480 palabras |
| SC-009 | script | Ninguna comprobación de las specs 005 y 006 falla |
| SC-002, SC-010 | manual | `manual-review.md` |
