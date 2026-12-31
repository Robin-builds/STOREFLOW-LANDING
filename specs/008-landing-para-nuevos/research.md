# Research: Landing para quien no conoce Almaceo

## R1. Cómo se guarda `landing-v1`

- **Decision**: etiqueta anotada `landing-v1` sobre `origin/main` (`2fc3233`), subida al remoto.
- **Rationale**: es inmutable y no crea otra rama que se pueda mover por error. El texto visible medido en `conoce.almaceo.cl` coincide con ese código. El commit local `ffa0299` es solo documentación.
- **Volver atrás**: restaurar desde la etiqueta `src`, `public`, `scripts`, `tests`, `next.config.ts`, `package.json` y `package-lock.json`, quitar los archivos nuevos, hacer commit y subir a `main`. Las specs no se tocan. En una urgencia, Vercel permite volver a promover el despliegue anterior.
- **Alternatives considered**: rama `landing-v1` (se puede mover); copiar la carpeta dentro del repo (duplica el código y entra al build).

## R2. Vista previa sin tocar producción

- **Decision**: subir la rama `008-landing-para-nuevos`; Vercel crea una vista previa. Producción cambia solo al subir a `main`.
- **Rationale**: es la vía ya conectada; no se reconecta nada. La guarda de publicación no consulta nada fuera de producción.
- **Por comprobar**: que el proyecto genere vistas previas y que el owner pueda abrirlas con su cuenta.

## R3. Apagar el bloque Fundador

- **Decision**: `founder.active` en `landing.ts`, `true` o `false`. Se comprueba una vez a mano.
- **Rationale**: es lo que pide FR-015; una variable de entorno y una doble compilación solo servían para probarlo.

## R4. Cómo caber en 7 pantallas

Medición de `conoce.almaceo.cl` el 2026-12-30:

| Ventana | Alto | Pantallas |
|---|---|---|
| 360×800 | 5.511 px | 6,89 |
| 390×844 | 5.275 px | 6,25 |
| 768×1024 | 4.588 px | 4,48 |
| 1366×768 | 3.753 px | 4,89 |
| 1440×900 | 3.770 px | 4,19 |

En 360×800 quedan 89 px libres.

### Boceto de largo (2026-12-30)

Los textos de la spec se inyectaron sobre la página publicada, en el navegador, sin tocar el repo. Referencia visual: [boceto-360.png](./boceto-360.png) (Fundador y el mes pueden variar de orden según la variante; no cambia el alto).

| Variante, a 360×800 | Pantallas |
|---|---|
| Teléfono a 200 px, sin más recortes | 8,11 |
| Márgenes menores, teléfono a 160 px, sin "Situación" | 7,48 |
| Receta completa, teléfono actual (248 px), con "Situación" | **6,45** |
| Receta completa, teléfono a 200 px, con "Situación" | 6,32 |

Con la receta, a 390×844 queda en 5,94. Se cuentan 556 palabras visibles.

- **Decision**: aplicar la receta solo bajo 640 px, conservando el teléfono a 248 px y la línea "Situación".

| Parte | Receta |
|---|---|
| Secciones | 22 px de relleno vertical; títulos de 24 px |
| Hero | título de 30 px, bajada de 16 px, menos márgenes |
| Dolores | sin íconos; título y texto en la misma línea, 15 px; relleno de 12 px |
| Atributos | 2 columnas, 14 px |
| Cómo funciona | números de 32 px, menos separación |
| Rubros | filas simples sin tarjeta ni ícono, 14 y 15 px |
| Preguntas | 15 px, filas de 44 px como mínimo |
| Cierre | menos relleno |

- **Rationale**: cumple con unos 440 px de margen sin perder contenido ni bajar de 14 px de texto o 44 px de botón. La primera estimación (teléfono chico y pocos ajustes) no alcanzaba.
- **Plan B**, en orden: teléfono a 200 px; quitar "Situación" de los 10 (FR-021).
- **Alternatives considered**: rubros en carrusel o acordeón (lo prohíbe 006 FR-005); permitir 8 pantallas en 360×800 (no hace falta).

## R5. Cómo se cuentan las palabras

- **Decision**: contar el texto visible de `main`, sin los avisos para lector de pantalla (`.sr-only`).
- **Rationale**: la spec limita palabras visibles. La prueba actual también cuenta "(se abre en una pestaña nueva)", que se repite en cada botón externo y sumaría unas 35 palabras que nadie ve.

## R6. Verificación

- **Decision**: se borra `scripts/verify-landing.mjs` (atado a los textos y requisitos anteriores). Lo que protege al visitante pasa a `tests/browser/landing.spec.ts`.
- **Rationale**: principio IV. La trazabilidad entre specs antiguas no cambia lo que se ve.

Ningún texto del contrato repite 9 palabras seguidas de la portada de almaceo.cl (comprobado el 2026-12-30).
