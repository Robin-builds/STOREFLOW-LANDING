# Feature Specification: Landing para quien no conoce Almaceo

**Feature Branch**: `008-landing-para-nuevos`

**Created**: 2026-12-30

**Status**: Draft. Hay decisiones tomadas por defecto que el owner debe confirmar (ver Aclaraciones)

**Input**: "Trabajar la landing desde la perspectiva de alguien que no sabe que existimos y puede que no tenga la necesidad, y debemos crearla. CTA: el mes gratis en Estándar y ser Fundador. Dejar claro, sin ambigüedades, que es una app Android para manejar el stock de pymes: sin internet, a oscuras, con una cuadrilla de operadores." · "La que tenemos no quiero perderla: arranca como una nueva, pero mantén las URL y todo, no quiero volver a conectarla en Vercel."

## Problema y usuario

**Usuario**: dueño o dueña de una pyme con mercadería. Llega desde un aviso o un enlace compartido, en el celular. No conoce Almaceo ni anda buscando una app de stock: cree que con el cuaderno, la planilla o la memoria le alcanza.

**Problema**: la landing actual le habla a quien ya sabe que tiene un problema.

- Pregunta "¿Cuánto te cuesta no saber?", pero no le da cómo comprobarlo en su propio negocio.
- El hero no dice qué es Almaceo en una frase. "App para Android" aparece en la nota chica.
- No menciona el mes con todo lo de Standard ni la oferta Fundador, que son las dos mejores razones para partir hoy.
- La linterna está escondida en la última pregunta y el trabajo en equipo, en la cuarta.

**Recorrido que debe provocar**: qué es esto → a mí también me pasa → así se resuelve → lo pruebo sin riesgo → si me sirve, me conviene entrar ahora.

### Qué se puede prometer hoy

Contrastado por el owner con el código de la app (1.1.1), la configuración de planes en producción y almaceo.cl/planes.

| Promesa | Veredicto | Cómo se dice |
|---|---|---|
| Mes gratis en Standard | Cierta. Parte sola al crear la empresa, dura 30 días y no hay cobro al terminar | "30 días con todo lo de Standard. Después sigues gratis" |
| Fundador | Cierta: Premium al precio de Standard para los primeros 100. Se otorga solo si el primer pago es del plan Standard y se pierde al dejar de pagar | Se dicen las condiciones, sin monto |
| "Incomparable" | No se puede verificar | Se reemplaza por lo que recibe: paga Standard, usa Premium |
| Sin internet | Cierta | "Funciona sin internet" |
| A oscuras | Cierta para escanear: el escáner tiene linterna, si el celular tiene flash | "Escanea a oscuras: el lector tiene linterna" |
| Cuadrilla de operadores | Cierta: roles Administrador y Operador. Gratis, 2 usuarios; Standard, hasta 10 | "Suma a tu equipo" |
| Supervisar los movimientos de cada operador | **Falsa hoy.** La app guarda quién registró cada movimiento, pero no lo muestra | "Tú ves todo lo que entra y sale", nunca "quién lo hizo" |

## Clarifications

### Session 2026-12-30

- Q: ¿Cuántos rubros debe mostrar "Así se usa en tu rubro"? → A: 10. A los 6 publicados se suman pastelerías, verdulerías, heladerías y venta de comida al paso, con textos redactados a partir de una investigación de cada rubro.
- Q: Con 10 rubros la página no cabe en 480 palabras: ¿qué límite se mueve? → A: Se mantienen las 7 pantallas y el tope sube a 600 palabras. Los rubros se muestran más compactos y, si aun así no cabe, se quita la línea "Situación" de los 10.
- Q: ¿La prueba de los 5 segundos con 5 dueños de pyme debe aprobarse antes de publicar? → A: Se elimina la prueba (era SC-013).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Entiendo qué es en la primera pantalla (Priority: P1)

Como persona que nunca oyó de Almaceo, quiero saber qué es y para quién, para decidir si sigo leyendo.

**Why this priority**: sin esto no se lee nada más.

**Independent Test**: abrir la página a 360×800 y leer sin deslizar.

**Acceptance Scenarios**:

1. **Given** un celular de 360×800, **When** carga la página, **Then** leo sin deslizar que es una app Android para controlar el stock de una pyme y veo el botón del mes gratis.

### User Story 2 - Descubro que tengo el problema (Priority: P1)

Como dueño que cree tener su stock bajo control, quiero una forma de comprobarlo, para darme cuenta solo.

**Why this priority**: quien no siente la necesidad no instala.

**Independent Test**: seguir los 3 pasos de "Haz la prueba" en un negocio, sin instalar nada.

**Acceptance Scenarios**:

1. **Given** que no siento la necesidad, **When** paso el hero, **Then** encuentro una prueba que puedo hacer en mi negocio con lápiz y papel, sin instalar nada.
2. **Given** que la hice, **When** sigo leyendo, **Then** veo tres situaciones que explican la diferencia y cómo las resuelve Almaceo.

### User Story 3 - Pruebo sin riesgo (Priority: P1)

Como interesado, quiero saber qué recibo, por cuánto tiempo y qué pasa después, para instalar sin temor a un cobro.

**Why this priority**: es la conversión principal.

**Independent Test**: leer el bloque del mes gratis y tocar un botón principal.

**Acceptance Scenarios**:

1. **Given** el bloque del mes gratis, **When** lo leo, **Then** sé qué incluye, que dura 30 días, que no pide tarjeta y qué conservo al terminar.
2. **Given** cualquier botón "Prueba un mes gratis", **When** lo toco, **Then** se abre la ficha de Almaceo en Google Play.

### User Story 4 - Entro como Fundador (Priority: P2)

Como interesado que ya se convenció, quiero saber qué gano por ser de los primeros, para suscribirme ahora.

**Why this priority**: es la segunda razón para partir hoy, y va después de la prueba.

**Independent Test**: leer el bloque Fundador y tocar su botón.

**Acceptance Scenarios**:

1. **Given** el bloque Fundador, **When** lo leo, **Then** sé cuántos cupos hay en total, qué recibo, qué plan debo contratar y cuándo lo pierdo.
2. **Given** ese bloque, **When** toco su botón, **Then** se abre almaceo.cl/planes.

### Edge Cases

- **Se agota el cupo Fundador**: el bloque se apaga con un solo cambio y la página queda sin huecos.
- **Alguien contrata Premium buscando ser Fundador**: no recibe la oferta. Por eso el bloque dice que se contrata Standard.
- **Usó 3 bodegas en el mes y no paga**: queda 1 activa. Lo explica la pregunta nueva.
- **Llega desde un iPhone**: "app Android" está en la primera pantalla y la pregunta del iPhone se mantiene.
- **Celular sin flash**: no puede escanear a oscuras; el texto solo promete la linterna del lector.
- **Venta por peso o fracciones**: la app solo anota cantidades enteras. Los rubros de comida hablan de cajas, sacos o envases, nunca de gramos ni de medios kilos.
- **Productos que vencen**: los lotes con vencimiento son de Premium. Ningún rubro promete avisar qué está por vencer.
- **Encabezado a 360 px**: el botón es más largo que el actual y debe caber junto al logo y a "Ingresar", sin desplazamiento lateral.

## Requirements *(mandatory)*

### Functional Requirements

**Claridad**

- **FR-001**: La primera frase de la bajada MUST decir que Almaceo es una app Android para controlar el stock de una pyme.
- **FR-002**: En 360×800, el título, esa frase y el botón principal del hero MUST verse sin deslizar.

**Necesidad**

- **FR-003**: Después del hero MUST ir la sección "Haz la prueba" con sus 3 pasos. MUST NOT requerir instalar, escribir datos ni hacer cálculos en la página.
- **FR-004**: La página MUST NOT mostrar cifras de pérdidas, porcentajes ni estudios.
- **FR-005**: Los 3 pares de dolor y resultado MUST conservarse, después de "Haz la prueba".

**Qué hace**

- **FR-006**: La página MUST mostrar los 4 atributos del contrato: sin internet, a oscuras, en equipo y con la cámara. Reemplazan al bloque de credibilidad.
- **FR-007**: Ningún texto MUST decir ni insinuar que se ve quién hizo cada movimiento.
- **FR-008**: Todo lo que no esté en el plan gratis MUST decirlo en el mismo bloque.

**Mes gratis**

- **FR-009**: Los 4 botones principales (encabezado, hero, mes gratis y cierre) MUST decir "Prueba un mes gratis" y abrir `https://play.google.com/store/apps/details?id=cl.almaceo.app`.
- **FR-010**: El bloque del mes gratis MUST decir duración, qué incluye, que no pide tarjeta y qué queda después. Absorbe al bloque "También desde el computador".
- **FR-011**: MUST existir la pregunta "¿Qué pasa cuando termina el mes gratis?". Reemplaza a la del lector de códigos, que ya cubren los atributos.

**Fundador**

- **FR-012**: El bloque MUST decir: primeros 100, Premium al precio de Standard, contratando Standard y mientras la suscripción siga activa.
- **FR-013**: La página MUST NOT mostrar montos, cupos restantes, cuenta regresiva ni la palabra "incomparable".
- **FR-014**: El botón del bloque MUST ser visualmente secundario y abrir `https://almaceo.cl/planes`.
- **FR-015**: El bloque MUST poder apagarse con un solo cambio, sin tocar el resto de la página.

**Continuidad**

- **FR-016**: La página MUST seguir en 7 pantallas o menos en las 5 ventanas de la spec 006 (360×800, 390×844, 768×1024, 1366×768 y 1440×900) y en 600 palabras visibles o menos.
- **FR-017**: Lo que no cambia la tabla de cambios de las specs 005, 006 y 007 MUST seguir cumpliéndose.

**Resguardo y publicación**

- **FR-018**: La landing publicada al 2026-12-30 MUST quedar guardada con el nombre `landing-v1` antes del primer cambio, y MUST poder volver a publicarse completa desde ahí.
- **FR-019**: La landing nueva MUST publicarse en `conoce.almaceo.cl` por la misma vía que la actual, sin reconectar el repo, el proyecto de Vercel ni el dominio. La dirección antigua MUST seguir redirigiendo.
- **FR-020**: La landing nueva MUST poder revisarse en una vista previa aparte. `conoce.almaceo.cl` MUST seguir mostrando la actual hasta que el owner apruebe publicar.

**Rubros**

- **FR-021**: "Así se usa en tu rubro" MUST mostrar exactamente 10 rubros, en el orden y con los textos del contrato. Lo que promete cada uno MUST estar incluido en el plan gratis y MUST NOT insinuar ventas por peso o fracciones, avisos de vencimiento, recetas ni descuento automático de insumos. Si con los rubros compactos la página no cumple FR-016, se quita la línea "Situación" de los 10, no solo de algunos.

### Cambios sobre specs anteriores

| Requisito anterior | Qué cambia |
|---|---|
| Orden (007, tabla de FR-012) | Encabezado, hero, haz la prueba, dolores, atributos, cómo funciona, mes gratis, rubros, Fundador, testimonios (solo reales), preguntas, cierre y pie |
| 4 puntos de credibilidad (006 FR-003) | Pasan a ser los 4 atributos. "El historial no se edita" deja de mostrarse; "Hecho en Chile" queda en el pie |
| Título de dolores, "¿Cuánto te cuesta no saber?" (005) | Pasa a "¿Por qué no calza?" |
| Bloque "También desde el computador" (007 FR-004 y FR-005) | Se integra al mes gratis. La etiqueta "En planes pagados" se reemplaza por lo que dice ese bloque: es de Standard y después se elige un plan. Carga masiva y descarga siguen nombradas como parte del panel web |
| 3 botones "Pruébala gratis" (006 FR-003 y FR-011) | Pasan a 4, con el texto "Prueba un mes gratis" |
| 6 rubros (007 FR-001) | Pasan a 10 (FR-021) |
| 480 palabras (007 FR-011) | Suben a 600 (FR-016); las 7 pantallas no cambian |
| Dos textos por rubro (007 FR-002) | Se mantienen, salvo que no quepan las 7 pantallas (FR-021) |
| Destino temporal en WhatsApp (005 FR-012) | Termina: la ficha de Google Play ya es pública |
| Nota del hero y del cierre | Textos del contrato |
| Pregunta del lector de códigos | Se reemplaza (FR-011) |
| Título y descripción para buscadores | Textos del contrato |

## Contrato de mensaje

**Hero**

| Elemento | Texto |
|---|---|
| Etiqueta | Adiós al cuaderno y a la planilla |
| Título | Deja de adivinar cuánto stock te queda |
| Bajada | Almaceo es una app Android para controlar el stock de tu pyme. Anota lo que entra y lo que sale, con o sin internet. |
| Botón | Prueba un mes gratis |
| Secundario | Ver cómo funciona |
| Nota | Sin tarjeta. Después sigues gratis con 1 bodega. |

**¿Tienes claro tu stock? Haz la prueba**

1. Elige un producto que vendas harto.
2. Anota cuántos crees que quedan.
3. Ahora anda a contarlos.

Remate: ¿No calzó? Imagina el resto.

**¿Por qué no calza?** · Con Almaceo lo sabes

| Dolor | Resultado |
|---|---|
| «¿Queda?» Y hay que ir a la bodega a mirar. | **Cuánto tienes.** Cada entrada suma y cada salida resta. |
| **Se acabó y no sabías.** Te enteras cuando el cliente ya se fue. | **Qué reponer.** Pones un mínimo y ves qué quedó por debajo. |
| **Falta mercadería.** Nadie recuerda cuándo salió ni por qué. | **Qué pasó.** Cada salida queda con fecha y motivo. |

**Hecha para trabajar en bodega**

| Atributo | Texto |
|---|---|
| Funciona sin internet | Se respalda cuando vuelve la señal. |
| Escanea a oscuras | El lector de códigos tiene linterna. |
| Suma a tu equipo | Tus operadores registran, tú ves todo lo que entra y sale. Gratis para 2 usuarios. |
| Tu celular es el lector | Lee códigos de barras y QR. |

**Cómo funciona**: sin cambios.

**Tu primer mes, con todo lo de Standard**

- Varias bodegas
- Hasta 10 usuarios, administradores u operadores
- Panel web: carga masiva con planilla y descarga para Excel

Cierre: 30 días, sin tarjeta. Después sigues gratis con 1 bodega y 2 usuarios, o eliges un plan.

Botón: Prueba un mes gratis

**Así se usa en tu rubro**: 10 rubros. Los 6 primeros son los publicados, con sus textos sin cambios; los 4 últimos son nuevos.

| Rubro | Situación | Con Almaceo |
|---|---|---|
| Minimarket | Repones productos todos los días. | Revisa qué reponer antes de hacer el pedido. |
| Ferretería | Cientos de códigos en la lista. | Escanea el código en vez de buscar entre nombres parecidos. |
| Distribuidora | Despachos que salen todo el día. | Cada despacho queda anotado con su fecha y su motivo. |
| Bodega | El celular pierde señal adentro. | Registra al fondo de la bodega, aunque no llegue la señal. |
| Tienda de ropa | Un modelo en muchas tallas. | Crea características como talla y color, y mira cuánto queda. |
| Repuestos | Piezas casi iguales entre sí. | Busca por código o escanéalo, y responde si queda. |
| Pastelería | Se acaba la harina a medio pedido. | Pon un mínimo a tus insumos y repón antes de quedar corto. |
| Verdulería | Llegan cajas y sacos cada día. | Anota lo que entra y lo que sale, también la merma. |
| Heladería | En verano un sabor vuela. | Anota los envases por sabor y mira cuál reponer. |
| Comida al paso | Falta pan justo en la hora punta. | Antes de abrir, mira qué quedó bajo el mínimo. |

**Sé Fundador: paga Standard, usa Premium**

- Bodegas y usuarios sin límite
- Historial completo
- Lotes con fecha de vencimiento

Condición: Para los primeros 100 que contraten Standard, mientras sigan suscritos.

Botón: Quiero ser Fundador

**Preguntas**: las 7 actuales, salvo que "¿Necesito un lector de códigos de barras?" se cambia por:

> **¿Qué pasa cuando termina el mes gratis?**
> Pasas al plan gratis, sin cobros: 1 bodega, hasta dos usuarios y los últimos 90 días del historial. Si usaste más bodegas, las adicionales quedan solo para consulta. Para seguir con todo, eliges un plan pagado.

**Cierre**: título "Parte hoy con tu primer producto", botón "Prueba un mes gratis" y nota "App para Android. Sin tarjeta."

**Buscadores y vista previa al compartir**: título "Almaceo · App Android para controlar el stock de tu pyme"; la descripción usa la bajada del hero.

## Success Criteria *(mandatory)*

### Measurable Outcomes

**Auto** = lo comprueba un script o una prueba de navegador. **Manual** = requiere a una persona.

| ID | Criterio | Tipo | Cubre |
|---|---|---|---|
| SC-001 | A 360×800, el título, la primera frase de la bajada y el botón principal quedan dentro de la ventana; la frase contiene "app Android", "stock" y "pyme" | Auto | FR-001, FR-002 |
| SC-002 | El orden de las secciones y los textos coinciden con el contrato | Auto | FR-003, FR-005, FR-006, FR-010 |
| SC-003 | 0 apariciones de `%`, `$`, "incomparable", "quién lo" y "quedan N cupos" en el texto visible | Auto | FR-004, FR-007, FR-013 |
| SC-004 | "Haz la prueba" no tiene campos ni botones | Auto | FR-003 |
| SC-005 | Los 4 botones principales tienen el texto y el destino de FR-009; 0 enlaces a `cl.storeflow.app` | Auto | FR-009 |
| SC-006 | El bloque del mes contiene "30 días", "sin tarjeta" y "1 bodega"; el de equipo, "2 usuarios" | Auto | FR-008, FR-010 |
| SC-007 | Hay 7 preguntas, con la del mes gratis y sin la del lector | Auto | FR-011 |
| SC-008 | El bloque Fundador contiene sus 4 condiciones y su botón secundario abre almaceo.cl/planes | Auto | FR-012, FR-014 |
| SC-009 | Con el bloque apagado no aparece la palabra "Fundador" y la página se publica sin errores | Manual | FR-015 |
| SC-010 | 7 pantallas o menos en las 5 ventanas y 600 palabras o menos | Auto | FR-016 |
| SC-011 | Las pruebas de navegador de las specs anteriores pasan, ajustadas solo en lo que indica la tabla de cambios | Auto | FR-017 |
| SC-012 | Lighthouse móvil: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 | Auto | Principio VI |
| SC-014 | `landing-v1` existe en el repo remoto y apunta a lo publicado el 2026-12-30 | Manual | FR-018 |
| SC-015 | `https://conoce.almaceo.cl` responde, y la dirección antigua redirige a ella, antes y después de publicar | Auto | FR-019 |
| SC-016 | Antes de publicar, la vista previa muestra la nueva y `conoce.almaceo.cl` la actual | Manual | FR-020 |
| SC-017 | Hay 10 rubros en orden, con la solución del contrato y con su situación en los 10 o en ninguno (según FR-021) | Auto | FR-021 |
| SC-018 | El owner confirma que los 4 rubros nuevos describen situaciones reales y no prometen nada fuera del plan gratis | Manual | FR-021 |

**Hueco declarado**: nada de esto mide si la página convence. La landing no tiene medición y la constitución la prohíbe sin aprobación. Tampoco se comprueba con personas si un desconocido entiende qué es Almaceo.

**Trazabilidad**: los 21 requisitos tienen al menos un criterio.

## Constitution Check (landing v1.3.1)

- **I. Veracidad**: cada promesa está contrastada arriba. No hay montos ni autoría de movimientos.
- **II. Una conversión principal**: instalar sigue siendo la única conversión primaria. Fundador es secundaria y va después. El principio cita el botón como "Pruébala gratis": conviene una enmienda PATCH que actualice esa cita.
- **III. Contenido separado**: los textos y destinos del contrato siguen en la fuente única de contenido.
- **IV. Simplicidad**: "Haz la prueba" es texto, no una calculadora.

## Condiciones para publicar

- **P-1**: en almaceo.cl, "Pruébala gratis" y "Empezar gratis" abren la app antigua (`cl.storeflow.app`). El botón Fundador lleva a ese sitio, así que se corrige antes en el sitio.
- **P-2**: la ficha de Google Play ofrece "gestión de productos y proveedores", y la app no tiene proveedores. Es la página a la que llegan los botones principales, así que se corrige en Play Console.

Comprobado el 2026-12-30: la ficha responde y todavía contiene la frase de P-2; el código de almaceo.cl todavía apunta a `cl.storeflow.app`.

## Fuera de alcance

- Mostrar en la app quién hizo cada movimiento. Va en una spec de la app; cuando se publique, se actualiza la constitución y recién ahí la landing puede hablar de supervisar a cada operador.
- Calculadora de pérdidas, formularios, medición, video y testimonios.
- Rubros fuera de los 10 del contrato y páginas separadas por rubro.
- Paleta, tipografía, capturas y versión en inglés.
- Cambios en los planes o en almaceo.cl, salvo P-1 y P-2.

## Assumptions

- **S-1**: "Mes gratis en Estándar" son los 30 días de Standard que hoy recibe toda empresa nueva. No es una oferta adicional.
- **S-2**: se mantienen el título y la etiqueta aprobados en las specs 005 y 006. La claridad se gana en la bajada.
- **S-3**: el tráfico llega sobre todo al celular, desde un aviso en redes o un enlace, sin haber buscado nada.
- **S-4**: "arranca como una nueva" significa página nueva con el mismo repo, dominio y proyecto de Vercel. Se reutilizan la marca, las capturas y los componentes que sirvan. La anterior queda guardada, no publicada en otra dirección.
- **S-5**: "varias bodegas" va sin número, porque la app permite 5 en Standard y almaceo.cl/planes publica 3.
- **S-6**: con los 10 rubros se estiman entre 570 y 590 palabras, bajo el tope de 600. Si la página construida se pasa, se recorta texto y no se sube el límite.
- **S-7**: la investigación de los 4 rubros nuevos encontró pocas fuentes específicas de Chile (merma, reposición diaria, demanda por sabor y por temporada). Sus textos son situaciones plausibles, no datos, y el owner los valida (SC-018).
- **S-8**: el pedido decía "3 botones principales". El encabezado, el hero y el cierre ya suman 3, y el contrato agrega uno en el bloque del mes gratis: son 4.
- **S-9**: los accesos "Ingresar", "Ver planes", "Contacto" y "Política de privacidad" siguen como hoy.
- **S-10**: lo publicado al 2026-12-30 es lo que está en `origin/main`. La rama local `main` tiene además un commit de documentación sin subir.

## Aclaraciones

### Tomadas por defecto, por confirmar con el owner

1. **¿De dónde llega el visitante?** Aviso en redes, en el celular y sin buscar nada (S-3).
2. **¿Cómo se crea la necesidad?** "Haz la prueba", contar un producto propio.
3. **¿Se publica sin hablar de supervisar a cada operador?** Sí, con "tú ves todo lo que entra y sale"; se agrega cuando la app muestre el nombre.
4. **¿Qué tan protagonista es Fundador?** Secundario, después del mes gratis.
5. **¿3 o 4 botones principales?** 4 (S-8).

### Resueltas

- **P: ¿Cómo se vuelve a la landing anterior?** R: Se restaura `landing-v1` completa y se publica por la misma vía, con las mismas URL.
- **P: ¿Pide tarjeta el mes gratis?** R: No. Se activa al crear la empresa, sin ningún paso de pago.
- **P: ¿Se puede decir "supervisa a tus operadores"?** R: No todavía. Supervisar da a entender que ves qué hizo cada uno, y la app no lo muestra.
- **P: ¿Se puede ser Fundador contratando durante el mes gratis?** R: Sí. Cuenta el primer pago de Standard, sea antes o después de los 30 días, mensual o anual.
- **P: ¿Se pierde Fundador al atrasarse un día?** R: No. Hay 7 días desde el vencimiento; después se pierde para siempre.
- **P: ¿El suscriptor número 100 entra?** R: Sí. El 101 ya no.
- **P: ¿Por qué no poner cuántos cupos Fundador quedan?** R: La landing es estática y el número quedaría viejo.
- **P: ¿Por qué no citar cuánto pierden las pymes por mal inventario?** R: No tenemos un dato propio, y contar un producto convence más que una cifra ajena.
