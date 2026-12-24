# Research: Rubros ampliados y panel web

## R1. ¿Sigue cabiendo en 7 pantallas?

Prototipo aplicado en el navegador sobre la página real, sin cambiar código (2026-12-23):

| Ventana | Hoy | Textos largos | Textos cortos |
|---|---|---|---|
| 360×800 | 6,74 | **7,15** (no cumple) | **6,96** |
| 390×844 | 6,06 | 6,50 | 6,34 |
| 768×1024 | 4,43 | 4,58 | 4,52 |
| 1366×768 | 4,92 | 4,93 | 4,88 |
| 1440×900 | 4,20 | 4,23 | 4,18 |

- **Decisión**: situaciones de una línea (≤ 34 caracteres), ya corregidas en la spec, y `--spacing-section` de 36 px en celular en vez de 40. Eso libera unos 56 px más y deja 360×800 cerca de 6,9.
- **Palabras**: 420 de 480.
- **Alternativa descartada**: 5 rubros. Cabe con más holgura, pero el pedido es extender.

## R2. Qué hace realmente el panel web

Comprobado en el código del panel y en sus notas de producción:

| Función | Qué hace | Quién y en qué plan |
|---|---|---|
| Carga masiva | Plantilla, vista previa de errores y confirmación. Solo crea productos nuevos. Planilla CSV, hasta 250 productos por archivo | Administrador. El código no exige plan pagado |
| Descarga | Productos y movimientos en CSV, que Excel abre | Administrador, plan con exportación (Standard o Premium) |

- **Decisión**: todo el bloque dice "En planes pagados", porque almaceo.cl ofrece el panel desde Standard. La landing promete lo mismo o menos que lo que entrega.
- **Decisión**: no se menciona el límite de 250. No desmiente el texto: con varios archivos se cargan todos.

## R3. Rubros nuevos

- **Tienda de ropa**: la app permite crear características propias ("Configurar productos"), como talla y color.
- **Repuestos**: la lista de productos se busca por nombre o código, y el código se escanea.
- El catálogo de planes no limita ninguna de las dos en Free.

## R4. "Ingresar" a almaceo.cl

- **Decisión**: `URLS.dashboard` se reemplaza por `URLS.website` = `https://almaceo.cl`, usada por los tres enlaces.
- **Consecuencia aceptada**: quien ya tiene cuenta da un toque más, porque la portada tiene su propio "Ingresar" al panel.

## R5. Pruebas que dependían de contadores

- La prueba de foco de la spec 004 usaba "Soy contador", el único enlace dentro de una tarjeta. Pasa a comprobar el resaltado del botón "+" de las preguntas, que es el otro estado de foco de esa spec.
- La fila manual SC-013 de la 005 pasa a probar "Contacto".

## R6. Íconos

- Nuevos, dibujados en el mismo trazo: camiseta, engranaje, subir y bajar.
- Se quitan los que ya nadie usa: `calendar`, `monitor`, `shield`, `notebook` y `check`.

## Preguntas sin resolver

Ninguna.
