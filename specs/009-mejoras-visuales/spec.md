# Spec — Más marca y más intención   ·   specs/009-mejoras-visuales/

**Creada**: 2026-12-30 · **Rama**: `009-mejoras-visuales` (parte de la 008, aún sin publicar) · **Estado**: borrador

**Pedido del owner, tras ver la vista previa de la 008**: que "Almaceo" lleve sus colores; que "Haz la prueba" deje de ser texto plano, con un efecto entretenido y acorde; que las tarjetas de "¿Por qué no calza?" reaccionen completas; descartar "Comida al paso" porque rompe el diseño; y darle más intención al bloque Fundador.

## Problema y usuario

**Usuario**: el de la 008, dueño o dueña de una pyme que no conoce Almaceo, casi siempre en el celular.

**Problema**: la página dice lo correcto pero se ve plana en los puntos que más importan. La marca se pierde en el texto blanco, la prueba no invita a hacerla y la oferta Fundador pasa desapercibida.

## Historias (priorizadas)

- **US-1 (P1) · La prueba dan ganas de hacerla.** Es lo que crea la necesidad.
- **US-2 (P1) · Fundador se nota.** Es la razón para suscribirse ahora.
- **US-3 (P2) · La marca se reconoce** en la primera frase.
- **US-4 (P2) · Nada se ve a medias**: tarjetas completas y rubros en filas parejas.

## Requisitos funcionales

- **FR-001**: En la bajada del hero, "Almaceo" MUST mostrarse con los dos colores de su logo, igual que en el encabezado, en tema claro y oscuro. La frase MUST seguir leyéndose igual.
- **FR-002**: Los 3 pasos de "Haz la prueba" MUST mostrarse como tres momentos visuales distintos que cuenten la prueba: el producto, lo que crees que queda y lo que hay al contar.
- **FR-003**: Con mouse, cada paso MUST reaccionar al pasar por encima. En celular, la reacción MUST ocurrir sin que el visitante tenga que descubrirla, al llegar a la sección.
- **FR-004**: Con movimiento reducido activado, MUST verse los 3 pasos completos y sin movimiento.
- **FR-005**: "Haz la prueba" MUST seguir sin campos, botones ni cálculos (008 FR-003).
- **FR-006**: Cada tarjeta de "¿Por qué no calza?" MUST reaccionar completa, dolor y resultado, desde cualquier punto de ella.
- **FR-007**: "Así se usa en tu rubro" MUST mostrar 9 rubros: los de la 008 sin "Comida al paso". Reemplaza a 008 FR-021 en la cantidad.
- **FR-008**: El bloque Fundador MUST ir justo después del mes gratis y antes de los rubros.
- **FR-009**: El bloque Fundador MUST destacarse visualmente con los colores de la marca, más que cualquier otro bloque intermedio. Su botón MUST seguir siendo secundario (constitución, principio II) y sus textos no cambian.
- **FR-010**: Se mantienen 7 pantallas o menos, 600 palabras o menos, texto de 14 px o más, botones de 44 px o más y sin dependencias nuevas.

## Criterios de aceptación

| ID | Criterio | Tipo | Cubre |
|---|---|---|---|
| SC-001 | Las dos partes de "Almaceo" en la bajada tienen los mismos colores que el logo del encabezado, en ambos temas | Auto | FR-001 |
| SC-002 | Con mouse, el aspecto de cada paso cambia al pasar por encima | Auto | FR-002, FR-003 |
| SC-003 | A 360×800, al deslizar hasta la sección, los pasos se activan sin tocar nada | Auto | FR-003 |
| SC-004 | Con movimiento reducido, los 3 pasos se ven y ninguno se mueve | Auto | FR-004 |
| SC-005 | "Haz la prueba" tiene 0 campos, botones y enlaces | Auto | FR-005 |
| SC-006 | Con el puntero sobre el dolor de una tarjeta, se resaltan también el resultado y su borde | Auto | FR-006 |
| SC-007 | Hay 9 rubros y no aparece "Comida al paso"; a 1366 px forman 3 filas de 3 | Auto | FR-007 |
| SC-008 | Fundador va entre el mes gratis y los rubros; su botón no tiene relleno | Auto | FR-008, FR-009 |
| SC-009 | Las pruebas existentes pasan, ajustadas en la cantidad de rubros y el orden | Auto | FR-010 |
| SC-010 | El owner revisa la vista previa en su celular y aprueba el efecto de la prueba y el realce de Fundador | Manual | FR-002, FR-009 |

Las comprobaciones se agregan a `tests/browser/landing.spec.ts`; no se crea otro verificador.

## Supuestos

- **S-1**: "comida rápida" es el rubro "Comida al paso".
- **S-2**: en tema claro, "Alma" va oscuro y "ceo" naranja, como en el logo; en oscuro, celeste y naranja.
- **S-3**: los números que ilustren la prueba (por ejemplo, 12 anotados y 9 contados) son un dibujo, no una cifra de pérdidas (008 FR-004).
- **S-4**: la 008 y la 009 se publican juntas.

## Fuera de alcance (no-objetivos)

- Cambiar textos, precios, condiciones de Fundador o destinos de los botones.
- Animaciones en otras secciones.
- Librerías de animación, video o imágenes nuevas.
- Lo que la 008 dejó pendiente fuera del repo (ficha de Google Play y almaceo.cl).

## Aclaraciones

### Confirmado por el owner

- **P: ¿Dónde va Fundador?** R: Justo después del mes gratis (FR-008). Confirmado el 2026-12-30.

## Segunda ronda (2026-12-30): atractiva para una campaña de Facebook

El visitante llega desde un aviso, en celular y sin mouse.

- **FR-011**: El punto de la etiqueta del hero MUST pasar de verde (todo bien) a rojo (alerta) en bucle. Con movimiento reducido, queda rojo.
- **FR-012**: Las tarjetas de dolor, bodega y rubros MUST animarse solas al entrar en pantalla y reaccionar al mouse.
- **FR-013**: En las tarjetas de dolor, el problema MUST verse en color de alerta y la solución destacada.
- **FR-014**: Cada atributo de bodega MUST tener una escena decorativa propia: sin señal, linterna, equipo y lector.
- **FR-015**: Cada rubro MUST tener ícono propio y color según el resultado que muestra.

Se mantienen: 7 pantallas, 600 palabras, sin dependencias, movimiento reducido (FR-004) y contraste AA.

## Tercera ronda (2026-12-30): menos saturada

Aprobada por el owner.

- **FR-016** (reemplaza FR-015): Los rubros MUST verse como grilla de 3×3 con ícono y nombre; al tocar uno se muestra su texto. Es la excepción a "nada escondido".
- **FR-017** (ajusta FR-013): Las tarjetas de dolor no llevan íconos.
- **FR-018**: Rojo solo para el problema, cian para la solución y naranja para Fundador y la marca. El mes gratis va sin caja.
- **FR-019**: El botón del encabezado MUST ir en una sola línea a 360 px.

- **FR-020**: Cada rubro MUST contar su situación en una historia corta de al menos 4 líneas en celular, en tono entretenido, con funciones del plan gratis.

## Publicación (2026-12-31)

- Landing publicada en `conoce.almaceo.cl` (`1e11b67`), aprobada por el owner.
- P-1 resuelta: almaceo.cl abre la ficha `cl.almaceo.app` (repo del sitio, `0cc5bd4`).
- P-2: "proveedores" quitado de la ficha de Google Play, en revisión de Google.
- Vuelta atrás: tag `landing-v1`.
