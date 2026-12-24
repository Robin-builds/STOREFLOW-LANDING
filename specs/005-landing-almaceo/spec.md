# Feature Specification: Landing de Almaceo enfocada en propuesta de valor

**Feature Branch**: `005-landing-almaceo`

**Repo**: `Robin-builds/STOREFLOW-LANDING` (no `official-site`)

**Created**: 2026-12-23

**Status**: Implementada. Sin decisiones pendientes; la publicación espera el acceso a producción en Google Play.

**Input**: "La landing está mal enfocada: está en la otra marca y solo reproduce lo mismo que la web. Quiero rehacerla manteniendo el layout y las funcionalidades más importantes, pero desde la propuesta de valor. La web nueva es almaceo.cl."

## Problema y usuario

**Usuario**: dueño o dueña de una pyme chilena con bodega, que llega desde un aviso, un mensaje o una recomendación, en el celular y sin conocer Almaceo.

**Problema**: la landing no le da una razón propia para instalar, y si se convence, lo manda al lugar equivocado.

- **Mensaje**: tiene el mismo H1 que almaceo.cl y las mismas secciones. Enumera funciones, no el resultado.
- **Marca**: dice StoreFlow en textos, logo, metadatos, dirección y en la captura de inicio.
- **Destinos rotos u obsoletos** (código y sitio publicado, 2026-12-23):

| Enlace | Hoy | Problema |
|---|---|---|
| "Pruébala gratis" | prueba de `cl.storeflow.app` | App deprecada. La vigente es `cl.almaceo.app` |
| "Soy contador" y "Contacto" | `wa.me/56900000000` | Número de relleno: nadie recibe el mensaje |
| "Ingresar" | `stockflow-web-eight.vercel.app/login` | El panel vigente está en `almaceo.cl/dashboard` |

- **Veracidad**: afirma "quién lo movió" (la app no lo muestra) y ofrece junto a "gratis" funciones que el plan Free no incluye.

**Rol de cada sitio**: almaceo.cl explica todo el producto en varias páginas. La landing defiende una sola idea en una sola página y termina en la instalación.

## Clarifications

### Session 2026-12-23

- Q: ¿Qué idea debe defender el titular de la landing: "Deja de adivinar cuánto stock te queda" (certeza) o "Funciona sin internet"? → A: "Deja de adivinar cuánto stock te queda" (certeza). "Con o sin señal" queda en la bajada y la credibilidad, no en el H1.
- Q: ¿Cómo debe decir la landing lo del historial, si en el plan Free solo se ven los últimos 90 días? → A: Sin mencionar plazo: se mantiene "no se borra" y no se precisa el límite de días (opción B). Riesgo aceptado por el owner.
- Q: ¿La nota del hero debe decir "Gratis para siempre con 1 bodega" o una frase sin promesa de permanencia? → A: Se mantiene "Gratis para siempre con 1 bodega · App para Android" (opción A). El owner asume el compromiso de que Free no vence.
- Q: Confirmado que Free muestra 90 días de historial, ¿se aclara en la landing? → A: Sí, solo en la pregunta sobre el costo. Reemplaza la respuesta anterior sobre el plazo.
- Corrección por veracidad (app 1.1.1): "El historial no se borra" pasa a "El historial no se edita". Los movimientos no se pueden modificar ni borrar por separado, pero al eliminar un producto se eliminan los suyos.

## Propuesta de valor

> **Para** dueños de negocios con bodega que llevan el stock de memoria, en cuaderno o en planilla,
> **Almaceo** les dice cuánto tienen, qué les falta y qué pasó con cada producto,
> **porque** basta anotar lo que entra y lo que sale en el celular, incluso sin señal.

Cada pilar parte de un dolor y se apoya en una función incluida en Free, para que quien instale gratis encuentre lo que se le prometió.

| # | Dolor | Resultado | Función que lo sostiene |
|---|---|---|---|
| 1 | Preguntan "¿queda?" y hay que ir a mirar | Respondes mirando el celular | Stock calculado con entradas y salidas |
| 2 | Sabes que se acabó cuando ya perdiste la venta | Repones antes de quedarte sin | Stock mínimo y alerta de stock bajo |
| 3 | Falta mercadería y nadie sabe qué pasó | Revisas qué salió, cuándo y por qué | Historial que no se edita |

Vencimientos **no es pilar**: en el catálogo de planes del repo de la app, los lotes no están en Free ni en Standard (ver A-2).

## User Scenarios & Testing *(mandatory)*

### US-1: Entiendo qué gano y lo instalo (P1)

Como dueño de un negocio con bodega, quiero entender en la primera pantalla qué problema me resuelve Almaceo, para decidir si lo instalo.

**Why this priority**: es la única conversión de la página.

**Independent Test**: abrir la landing a 390×844, leer sin desplazarse y apretar el botón principal.

1. **Given** una pantalla de 390×844, **When** carga la página, **Then** H1, bajada y "Pruébala gratis" se ven completos sin desplazarse.
2. **Given** cualquiera de los tres botones "Pruébala gratis", **When** lo aprieto, **Then** se abre la ficha pública de Almaceo en Google Play.

### US-2: Lo prometido como gratis es gratis (P1)

Como dueño que instala el plan Free, quiero encontrar lo que la landing me prometió, para no sentirme engañado.

**Why this priority**: la constitución declara la veracidad no negociable.

**Independent Test**: contrastar cada función mencionada con el catálogo de planes vigente.

1. **Given** una función que Free no incluye, **When** la landing la menciona, **Then** en ese mismo bloque se lee "En planes pagados".
2. **Given** los tres pilares, **When** uso una cuenta Free, **Then** los tres funcionan.

### US-3: Me reconozco en mi rubro (P2)

Como dueño de minimarket, ferretería, distribuidora o bodega, quiero ver mi caso, para creer que me sirve.

**Why this priority**: refuerza la decisión, pero la página convierte sin esto.

**Independent Test**: leer cada tarjeta y comprobar que nombra una situación del rubro y un pilar.

1. **Given** la sección de rubros, **When** la reviso, **Then** hay cuatro tarjetas y cada una conecta una situación del rubro con uno de los tres pilares.

### US-4: Soy contador y quiero recomendarla (P2)

Como contador, quiero escribir por WhatsApp, para evaluar si se la recomiendo a mis clientes.

**Why this priority**: es el canal de crecimiento definido, pero no el público principal de la página.

**Independent Test**: apretar "Soy contador" y revisar número y mensaje.

1. **Given** el bloque de contadores, **When** aprieto "Soy contador", **Then** se abre WhatsApp con el número real de Almaceo y un mensaje que nombra Almaceo.

### Casos borde

- **La ficha de Google Play aún no es pública**: la landing nueva no se publica (FR-013).
- **Alguien abre la dirección antigua**: llega a la nueva (FR-021).
- **Sin JavaScript**: se ven el contenido, la primera captura y las preguntas, que se abren y cierran.
- **No hay testimonios reales**: la sección no aparece ni deja un espacio vacío.
- **Una función cambia de plan**: se actualiza la landing antes de aplicar el cambio de plan.
- **Visitante en iPhone**: lee "Android" junto al botón principal y en las preguntas.

## Requirements *(mandatory)*

### Mensaje

- **FR-001**: El H1 MUST expresar un resultado para el dueño y MUST ser distinto del H1 de almaceo.cl.
- **FR-002**: La página MUST mostrar exactamente 3 dolores y 3 resultados, emparejados y en el orden de la tabla de Propuesta de valor.
- **FR-003**: Cada resultado MUST nombrar la función que lo sostiene, y esa función MUST estar en Free.
- **FR-004**: Toda mención de una función que Free no incluye MUST llevar "En planes pagados" en el mismo bloque. Aplica a más de una bodega, más de dos usuarios, panel web, exportar a Excel y lotes con vencimiento.
- **FR-005**: Junto al botón principal del hero MUST leerse que es gratis, el límite de 1 bodega y que es para Android. La nota mantiene "para siempre" según el contrato de mensaje.
- **FR-006**: La página MUST NOT mostrar montos, métricas de tracción ni testimonios inventados, ni afirmar que se ve quién hizo un movimiento o que se cargan productos desde Excel.
- **FR-022**: La pregunta sobre el costo MUST decir "En el plan gratis ves los últimos 90 días del historial." (dato de producción, A-2). Fuera de las preguntas frecuentes la página MUST NOT indicar un plazo de historial, ni decir "para siempre" sobre el historial.
- **FR-007**: Fuera de las preguntas frecuentes, ninguna frase de más de 8 palabras MUST ser idéntica a una del Inicio de almaceo.cl.

### Layout y funcionalidades que se conservan

- **FR-008**: El orden MUST ser: encabezado, hero, credibilidad, dolores, resultados, cómo funciona, rubros, contadores, testimonios (solo si hay reales), preguntas frecuentes, cierre y pie.
- **FR-009**: MUST conservarse el recorrido de capturas con pausa, el modo claro/oscuro, el enlace de salto, las preguntas desplegables sin JavaScript y los estados de interacción de la spec 004.
- **FR-010**: El encabezado MUST contener solo logo, "Ingresar", cambio de tema y "Pruébala gratis".

### Conversión y destinos

- **FR-011**: "Pruébala gratis" MUST aparecer en encabezado, hero y cierre, con el mismo texto y destino.
- **FR-012**: Su destino MUST ser la ficha pública de `cl.almaceo.app` en Google Play. Mientras esa ficha no sea pública, MUST abrir WhatsApp con un mensaje para pedir la prueba (publicación pedida por el owner el 2026-12-23).
- **FR-013**: La landing MUST NOT publicarse con un botón principal que lleve a un error: no puede enlazar a la ficha de Google Play mientras no abra sin sesión iniciada.
- **FR-014**: "Soy contador" y "Contacto" MUST abrir WhatsApp con el número vigente de Almaceo.
- **FR-015**: "Ingresar" MUST abrir `https://almaceo.cl/dashboard`.
- **FR-016**: La pregunta sobre el costo MUST enlazar a `https://almaceo.cl/planes`, sin montos.
- **FR-017**: La política de privacidad enlazada MUST ser la de Almaceo y estar disponible.

### Marca

- **FR-018**: "StoreFlow", "StockFlow" y "Almacea" MUST NOT aparecer en textos, textos alternativos, metadatos, imagen para compartir ni enlaces.
- **FR-019**: Las capturas MUST ser de la app Almaceo vigente, tomadas con datos de ejemplo, y MUST NOT mostrar la marca antigua ni funciones pagadas.
- **FR-020**: La dirección pública MUST NOT contener una marca antigua.
- **FR-021**: La dirección antigua MUST redirigir de forma permanente a la nueva.

## Contrato de mensaje (copy propuesto)

El owner lo aprueba antes de `/speckit-plan`.

| Bloque | Texto |
|---|---|
| Etiqueta | Inventario para negocios con bodega |
| H1 | **Deja de adivinar cuánto stock te queda** |
| Bajada | Anota lo que entra y lo que sale desde tu celular, con o sin señal. Almaceo lleva la cuenta y te muestra qué está por acabarse. |
| Botones | Pruébala gratis · Ver cómo funciona |
| Nota | Gratis para siempre con 1 bodega · App para Android |
| Credibilidad | Con o sin señal · La cámara es tu lector de códigos · El historial no se edita · Hecho en Chile |
| Título dolores | ¿Cuánto te cuesta no saber? |
| Dolor 1 | **«¿Queda?»** Y hay que ir a la bodega a mirar. |
| Dolor 2 | **Se acabó y no sabías.** Te enteras cuando el cliente ya se fue. |
| Dolor 3 | **Falta mercadería.** Nadie recuerda cuándo salió ni por qué. |
| Título resultados | Con Almaceo lo sabes |
| Resultado 1 | **Cuánto tienes.** Cada entrada suma y cada salida resta. El stock se calcula solo. |
| Resultado 2 | **Qué reponer.** Pones un mínimo por producto y ves cuáles quedaron por debajo. |
| Resultado 3 | **Qué pasó.** Cada salida queda en el historial con su fecha y su motivo. |
| Pasos | 1. Crea tu cuenta · 2. Carga tus productos con la cámara · 3. Anota lo que entra y lo que sale |
| Minimarket | Revisa qué reponer antes de hacer el pedido. |
| Ferretería | Escanea el código en vez de buscar entre nombres parecidos. |
| Distribuidora | Cada despacho queda anotado con su fecha y su motivo. |
| Bodega | Registra al fondo de la bodega, aunque no llegue la señal. |
| Contadores | **Tus clientes pueden llegar a fin de mes con el inventario anotado** · Soy contador |
| Cierre | **Parte hoy con tu primer producto** · Pruébala gratis |

## Success Criteria *(mandatory)*

**Auto** = verificable con un script o prueba de navegador. **Manual** = requiere a una persona.

| ID | Criterio | Tipo | Cubre |
|---|---|---|---|
| SC-001 | El H1 coincide con el contrato y difiere del H1 de almaceo.cl | Auto | FR-001 |
| SC-002 | Hay 3 dolores y 3 resultados, en el mismo orden de pilares | Auto | FR-002 |
| SC-003 | Los 3 pilares se completan en una cuenta Free | Manual | FR-003 |
| SC-004 | 100% de los bloques que nombran una función pagada incluyen "En planes pagados" | Auto | FR-004 |
| SC-005 | La nota del hero contiene "Gratis", "1 bodega" y "Android" | Auto | FR-005 |
| SC-006 | 0 montos y 0 frases de la lista prohibida en el HTML | Auto | FR-006, FR-022 |
| SC-007 | 0 frases de más de 8 palabras iguales a las del Inicio de almaceo.cl, sin contar preguntas | Auto | FR-007 |
| SC-008 | El orden de secciones y los elementos del encabezado son los definidos | Auto | FR-008, FR-010 |
| SC-009 | Recorrido, pausa, tema, enlace de salto y preguntas operan con teclado; las preguntas también sin JavaScript | Auto | FR-009 |
| SC-010 | Los 3 botones principales tienen igual texto y destino, con `id=cl.almaceo.app` | Auto | FR-011, FR-012 |
| SC-011 | Antes de publicar, la ficha de Google Play responde 200 sin sesión | Auto | FR-013 |
| SC-012 | WhatsApp, Ingresar, Planes y Privacidad tienen el destino definido; los tres enlaces web responden sin error; la política enlazada es la de Almaceo | Auto (contenido de la política: Manual) | FR-014 a FR-017 |
| SC-013 | Un mensaje de prueba desde "Soy contador" llega al WhatsApp del owner | Manual | FR-014 |
| SC-014 | 0 apariciones de marcas antiguas en HTML, metadatos, enlaces y dirección pública | Auto | FR-018, FR-020 |
| SC-015 | 0 capturas y 0 imágenes para compartir con marca antigua o funciones pagadas | Manual | FR-018, FR-019 |
| SC-016 | La dirección antigua responde 308 (o 301) hacia la nueva | Auto | FR-021 |
| SC-017 | Sin scroll horizontal a 360, 768 y 1440 px; hero completo a 390×844 | Auto | US-1, Principio V |
| SC-018 | Lighthouse móvil: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 | Auto (se ejecuta aparte; puntajes en `manual-review.md`) | Principio VI |
| SC-019 | 4 de 5 dueños de negocio explican con sus palabras qué resuelve, tras ver solo el hero 5 segundos | Manual | FR-001 |

**Hueco declarado**: no hay criterio de tasa de conversión porque la landing no mide nada y su constitución prohíbe agregar medición sin aprobación. SC-019 mide comprensión, no instalaciones.

**Trazabilidad**: cada prueba lleva el ID del FR que cubre, y un verificador falla si un FR queda sin prueba o sin revisión manual registrada.

## Constitution Check (landing v1.1.0)

| Regla | Situación |
|---|---|
| I. Veracidad: existir hoy en la app publicada | **Bloquea la publicación** hasta que Almaceo sea pública en Google Play (FR-013) |
| I. Exclusiones | Falta prohibir "quién hizo el movimiento", que la constitución del sitio ya prohíbe |
| II. Una conversión | Cumple. Contadores y Planes quedan subordinados |
| III. Contenido y URLs en un solo archivo | Cumple |
| IV. Estática y sin dependencias | Cumple. Una herramienta de pruebas de navegador requiere aprobación en el plan |

**Puerta de entrada**: enmienda **1.2.0 (MINOR)**, pendiente de aprobación.

1. El producto pasa a llamarse Almaceo en título y reglas.
2. Principio I: "MUST NOT afirmarse que la app muestra quién hizo cada movimiento mientras no lo muestre".
3. Principio I: "Toda función que el plan Free no incluya MUST indicarlo en el mismo bloque".

## Assumptions

- **S-1**: Se reutiliza el repo de la landing. No se crea otro proyecto ni se toca `official-site`.
- **S-2**: Paleta, tipografía e ícono no cambian. El logo es el wordmark de almaceo.cl.
- **S-3**: El WhatsApp vigente es el que publica almaceo.cl (+56 9 5759 6588).
- **S-4**: Confirmado en la app 1.1.1: al completar los datos del negocio, la app crea la "Bodega Principal".
- **S-5**: Las capturas nuevas las tomó el agente a pedido del owner, con la app 1.1.1 y datos de ejemplo.

## Fuera de alcance

- Versión en inglés.
- Precios, cobro, formularios, cuentas o captura de correos.
- Medición, píxeles de avisos y pruebas A/B.
- Landings separadas por rubro o para contadores.
- Rediseño visual o animaciones nuevas.
- Cambios en almaceo.cl, el panel o la app, incluida la corrección de su enlace a Google Play.
- Ventas, proveedores y precios de compra o venta, que aún no existen en la app.

## Aclaraciones

### Resueltas con evidencia (2026-12-23)

- **P: ¿La app muestra quién hizo cada movimiento?** R: No. Guarda el dato, pero el historial no lo muestra.
- **P: ¿Se puede instalar hoy Almaceo desde un enlace público?** R: No. La ficha de `cl.almaceo.app` responde "Not Found"; la de `cl.storeflow.app` sigue pública.
- **P: ¿Sirven las capturas actuales?** R: No. La de inicio muestra la marca StoreFlow, 9 bodegas y 7 usuarios, y la de bodegas muestra una función pagada.

### Resueltas con el owner (2026-12-23)

- **A-1. Ángulo del mensaje.** Decidido: "deja de adivinar" (certeza). Ver Clarifications.

### Pendientes del owner

Cada una tiene un supuesto con el que se puede avanzar. Ninguna se cierra con una respuesta de este documento: requieren al owner o producción.

- **A-2. ¿Qué plan incluye lotes y vencimientos?** Las fuentes no coinciden:

  | Límite | Migraciones de la app | almaceo.cl/planes |
  |---|---|---|
  | Usuarios en Free | 2 | 1 |
  | Bodegas en Standard | 5 | 3 |
  | Lotes y vencimientos | Solo Premium | No lo menciona |
  | Historial visible en Free | 90 días | No lo menciona |

  **Resuelta (2026-12-23)** con `planes_catalogo` de producción (consulta de solo lectura autorizada por el owner):

  | Plan | Bodegas | Usuarios | Exportar | Lotes | Historial visible |
  |---|---|---|---|---|---|
  | Free | 1 | 2 | No | No | 90 días |
  | Standard | 5 | 10 | Sí | No | 365 días |
  | Premium | Sin límite | Sin límite | Sí | Sí | Sin límite |

  La tabla no incluye el panel web: sigue como función pagada según FR-004.
- **A-3. Dirección pública.** Resuelta: `conoce.almaceo.cl`, configurada en Vercel.
- **A-4. Política de privacidad.** Resuelta: `https://robin-builds.github.io/almaceo-legal/`, el texto del repo `almaceo-legal`, ya público.
