# Research: Landing de Almaceo enfocada en propuesta de valor

Fecha de las comprobaciones externas: **2026-12-23**. Todo lo marcado "medido" salió de una consulta real ese día.

## Estado de los destinos (medido)

| Destino | Resultado | Consecuencia |
|---------|-----------|--------------|
| `play.google.com/store/apps/details?id=cl.almaceo.app` | 404 | FR-013 bloquea la publicación |
| `play.google.com/store/apps/details?id=cl.storeflow.app` | 200 | La app antigua sigue pública; no se enlaza |
| `almaceo.cl/dashboard` | 200 tras redirigir a `/dashboard/login` | FR-015 se cumple; el enlace funciona |
| `almaceo.cl/planes` | 200 | FR-016 se cumple |
| `almaceo.cl/privacidad` | 404 | FR-017 bloquea la publicación (A-4) |
| `conoce.almaceo.cl` | 404 | El dominio aún no apunta a nada (A-3) |
| `storeflow-landing-eight.vercel.app` | 200 | Es la dirección antigua que hay que redirigir |
| `almaceo.cl` (Inicio) | 200 | Se guardó copia del texto para FR-007 |

Hallazgo adicional: el botón "Pruébala gratis" de almaceo.cl enlaza a la prueba de `cl.storeflow.app`. Está
fuera de alcance (la spec excluye cambios en almaceo.cl) pero conviene avisar al owner.

## R1. Redirección de la dirección antigua (FR-021, SC-016)

- **Decisión**: `redirects()` en `next.config.ts` con `has: [{ type: "host", value: "<host antiguo>" }]`,
  `source: "/:path*"`, `destination: "https://<host nuevo>/:path*"`, `permanent: true`.
- **Fundamento**: la guía instalada confirma que `permanent: true` responde **308** y que `has` acepta
  `type: "host"`. Se prueba en local con `next start` y la cabecera `Host`, sin desplegar.
- **Alternativas**: redirección de dominio en el panel de Vercel (fuera del repo, no se puede probar ni
  revisar en un PR); `proxy.ts` (más código para lo mismo).
- **Requisito operativo del owner**: el dominio antiguo debe seguir asignado al proyecto de Vercel, o la
  redirección nunca se ejecuta.
- **Riesgo**: el host nuevo podría repetirse en `next.config.ts`. Se intenta primero importar `URLS` desde
  `landing.ts`; si el build no lo admite, se escribe literal y SC-016 compara ambos valores.

## R2. Guarda de publicación (FR-013, FR-017)

- **Decisión**: `scripts/gate-publish.mjs` se ejecuta antes de `next build` (`"build": "node scripts/gate-publish.mjs && next build"`).
  Si `VERCEL_ENV === "production"`, comprueba que la ficha de Google Play, la URL de privacidad y la dirección nueva respondan 200
  sin sesión, y sale con error si no. En local y en previews no hace nada.
- **Fundamento**: el repo despliega a producción al fusionar a `main`. Un build fallido deja la versión
  anterior en producción, así que el sitio actual sigue vivo. Es lo único que convierte el MUST NOT en
  algo que no depende de que alguien se acuerde.
- **Alternativas**: solo checklist manual (se puede saltar); GitHub Action (agrega una pieza ajena al repo).
- **Riesgo**: Google Play puede responder 404 a un servidor fuera de Chile si la app solo está publicada
  ahí. Mitigación: la guarda consulta con `&hl=es_CL&gl=CL`. Si aun así falla con la ficha
  pública, se corrige la consulta en un commit revisable. No hay variable para saltarse la guarda.

## R3. Verificador sin dependencias (SC automáticos)

- **Decisión**: `scripts/verify-landing.mjs` arranca `next start`, descarga el HTML y comprueba cada SC con
  Node 22 (`fetch`, `node:assert`). Divide el HTML en bloques con expresiones regulares sobre `li`, `details`,
  `p` y `figure`: el HTML que genera React es regular y cerrado, así que no hace falta un analizador.
- **Fundamento**: Principio IV prohíbe dependencias sin aprobación; el 90 % de los SC se puede probar sobre el
  HTML.
- **Alternativas**: `cheerio` o `jsdom` (dependencias para un uso trivial).
- **Riesgo**: una regex puede fallar si cambia la estructura de las secciones. Mitigación: las comprobaciones
  usan atributos `data-*` explícitos (ver contrato de contenido), no la forma del marcado.

## R4. Pruebas de navegador (SC-009, SC-017, SC-018)

- **Decisión propuesta (P-1, requiere aprobación)**: `@playwright/test` como devDependency para teclado,
  scroll horizontal y hero a 390×844. Lighthouse se corre con `npx lighthouse` en una sola ejecución, sin
  instalarlo.
- **Fundamento**: son comportamientos de navegador; un script sobre HTML no los ve.
- **Si se rechaza P-1**: SC-009 y SC-017 pasan a "Manual con evidencia" (capturas y pasos en
  `manual-review.md`) y se pierde la repetibilidad; la spec los marca Auto, así que habría que enmendarla.
- **Antes de instalar o ejecutar `npx`** se pide confirmación (flujo de la constitución).

## R5. Trazabilidad (FR sin prueba)

- **Decisión**: cada comprobación del verificador se declara con los FR que cubre, por ejemplo
  `check("SC-004", ["FR-004"], …)`. Al final el script lee los `FR-xxx` de `spec.md` y falla si alguno no
  aparece ni en una comprobación automática, ni en una prueba de navegador aprobada, ni en `manual-review.md` (con fecha y quién revisó).
- **Fundamento**: es el verificador que pide la spec ("falla si un FR queda sin prueba o sin revisión").
- **Detalle**: FR-013 y FR-017 se cubren con la guarda y con SC-011/SC-012; FR-019 con SC-015 (manual).

## R6. Copia del Inicio de almaceo.cl (FR-007, SC-007)

- **Decisión**: se guarda el texto visible en `contracts/almaceo-inicio-snapshot.txt` (79 líneas). La
  comparación normaliza (minúsculas, sin tildes ni puntuación) y busca secuencias de 9 palabras seguidas.
  La sección de preguntas frecuentes se excluye del recuento, como dice FR-007.
- **Fundamento**: reproducible y sin red; si almaceo.cl cambia, se vuelve a capturar a propósito.
- **Hallazgo que condiciona el copy**: la landing actual comparte con el Inicio frases largas (introducción
  de dolores, de pasos, bajada del cierre, notas). El copy complementario del contrato las reemplaza todas.

## R7. Wordmark y tokens de marca (FR-018, S-2)

- **Decisión**: el logo pasa a "ALMA" + "CEO". "ALMA" reutiliza `--wordmark-store` (cian en oscuro, tinta en
  claro). "CEO" usa un token nuevo `--wordmark-ceo` con los valores que usa almaceo.cl: naranja de marca en
  oscuro y `#b45309` en claro. El ícono no cambia.
- **Fundamento**: S-2 pide el wordmark de almaceo.cl y paleta sin cambios; el token es el mismo que ya publica
  el sitio hermano, no un color nuevo.
- **Riesgo**: contraste AA de `#b45309` sobre el fondo del encabezado translúcido en claro. Se mide en
  implementación; si no alcanza 4.5:1 en texto de 24 px, se ajusta el token y se anota.

## R8. Clave de tema

- **Decisión**: `THEME_STORAGE_KEY` pasa a `"almaceo-theme"`.
- **Fundamento**: la clave se imprime en el script inline del `<head>`, o sea en el HTML; SC-014 exige 0
  apariciones de marcas antiguas ahí.
- **Costo**: quien guardó un tema a mano ve el del sistema una vez. Aceptable en una landing.

## R9. Contenido que desaparece por veracidad

Se retira o se reescribe (por FR-004, FR-006 y FR-022) lo que hoy afirma la landing y Free no cumple:

| Hoy dice | Problema | Destino |
|----------|----------|---------|
| "Sabes quién movió qué", "con usuario y fecha" | La app no lo muestra | Eliminado en todo el copy |
| Lotes y vencimientos (dolor, beneficio, rubro minimarket) | Fuera de Free (A-2) | Eliminado; no es pilar |
| "Reporte web", "Revisas desde el computador" | Panel web es de pago | Eliminado |
| "Varias bodegas y usuarios" en FAQ | De pago | FAQ lo dice con "En planes pagados" |
| Captura `bodega.png` (lista de bodegas) | Muestra función de pago | Se elimina del recorrido |
| "Datos... solo los ven los usuarios que tú invitas" | Invitar es equipo, de pago | Se recorta la frase |
| Descripción "Desarrollado por chileapps.cl" y byline | Marca ajena a la spec | Se retira |

## R10. Preguntas frecuentes con enlace (FR-016)

- **Decisión**: `Faq` del tipo de contenido gana un `link?: Cta` opcional; el componente lo pinta al final de
  la respuesta. Solo lo usa la pregunta sobre el costo.
- **Alternativa descartada**: incrustar la URL en el texto de la respuesta (rompe el Principio II: ninguna
  URL fuera de `URLS`).

## R11. Ficha de Play: parámetros

- El destino público de los botones es `https://play.google.com/store/apps/details?id=cl.almaceo.app`
  (SC-010 pide `id=cl.almaceo.app`). Sin `hl`/`gl`: que Google elija el idioma del visitante.
- La guarda (R2) sí agrega `hl=es_CL&gl=CL`.

## Preguntas sin resolver

Ninguna bloquea el diseño. Las que siguen son del owner y condicionan la **publicación**, no el código:
A-3 (dominio nuevo creado y apuntando al proyecto), A-4 (URL pública
de la política de privacidad), P-1 (aprobar Playwright) y la aprobación de la enmienda 1.2.0.
