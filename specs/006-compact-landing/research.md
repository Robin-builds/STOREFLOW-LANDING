# Research: Landing comprimida

## R1. ¿Caben los contenidos en 7 pantallas?

- **Decisión**: sí, con la compresión descrita en la spec.
- **Evidencia**: prototipo aplicado en el navegador sobre la página real, sin cambiar código (2026-12-23):

| Ventana | Hoy | Prototipo |
|---|---|---|
| 360×800 | 10,4 | **6,68** |
| 390×844 | 9,5 | **6,10** |
| 768×1024 | 6,5 | **4,78** |
| 1366×768 | 7,6 | **4,94** |
| 1440×900 | 6,5 | **4,21** |

  Palabras: de 527 a 391 (máximo 420). Se cuentan dentro de `<main>`, igual que la medición inicial.
- **Riesgo**: en 360×800 el margen es de unos 250 px. Es la ventana que hay que vigilar.

## R2. Unir dolores y resultados

- **Decisión**: una tarjeta por par: arriba el dolor, abajo el resultado, separados por una línea. El resultado lleva ícono y color primario para que pese más que el dolor.
- **Fundamento**: ahorra unos 590 px en celular, y el resultado se lee justo después de su problema.
- **Títulos**: "¿Cuánto te cuesta no saber?" queda como título y "Con Almaceo lo sabes" como línea bajo él. Ambos son textos aprobados.
- **Alternativa**: mantener dos secciones más apretadas. Ahorra menos y obliga a recordar el problema.

## R3. Tema sin botón

- **Decisión**: eliminar botón, script y `localStorage`. El tema depende solo de `prefers-color-scheme`.
- **Fundamento**: el CSS ya tiene esa regla para cuando no hay JavaScript (`:root:not([data-theme])`). Al no fijar `data-theme` en `<html>`, pasa a ser la única vía. Una elección guardada antes se ignora porque nadie la lee.
- **Se conserva**: `[data-theme="dark"]`, porque el bloque de cierre lo usa para ser oscuro siempre.
- **Se borra**: el bloque `[data-theme="light"]` duplicado, las reglas de los íconos sol y luna, y los textos `themeToggle` y `themeLabel`.

## R4. Espacio entre secciones

- **Decisión**: `--spacing-section` pasa de `clamp(4rem, 9vw, 7rem)` a `clamp(2.5rem, 4vw, 3.5rem)`, y la separación entre título y contenido baja a 24 px en celular y 32 px en computador.
- **Fundamento**: un solo token mueve todas las secciones (Principio III).

## R5. Botones de 44 px

- **Hallazgo**: los controles del recorrido miden hoy 36 y 28 px, así que FR-006 no se cumple.
- **Decisión**: subir su área táctil a 44 px de alto sin agrandar los puntos. Cuesta unos 8 px.

## R6. Pruebas

- **Largo, palabras, tamaños y tema**: en `tests/browser/compact.spec.ts`, porque dependen del navegador.
- **Contenido y textos**: en `scripts/verify-landing.mjs`.
- **Identificadores**: las specs 005 y 006 repiten números (FR-001…). Las pruebas de la 006 usan el prefijo `006/FR-001`, y la trazabilidad revisa cada spec por separado.
- **Cambios a la 005**: solo los de la tabla de FR-012: pares en una sección, nuevo orden, encabezado sin botón y prueba de tema reemplazada.

## Preguntas sin resolver

Ninguna.
