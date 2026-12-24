# Feature Specification: Landing de Almaceo comprimida

**Feature Branch**: `006-compact-landing` (parte de `005-landing-almaceo`, aún sin fusionar)

**Created**: 2026-12-23

**Status**: Implementada. Falta la revisión del owner en su celular (SC-012)

**Input**: "Está muy extensa, acórtala en máximo 7 scroll, quita el botón de tema oscuro, cambia 'Inventario para negocios con bodega', eso es demasiado obvio. Me gusta el contenido pero debemos comprimirlo."

## Problema y usuario

**Usuario**: el mismo de la spec 005: dueño o dueña de una pyme con bodega, que llega desde un aviso o una recomendación, casi siempre en el celular.

**Problema**: la landing defiende una sola idea, pero la repite en demasiado espacio. Quien la abre en el celular tiene que recorrer más de 9 pantallas para llegar al último "Pruébala gratis". Además, la primera línea que lee dice algo que ya sabe de sí mismo.

Medición del 2026-12-23, con las preguntas cerradas ("pantallas" = alto de la página ÷ alto de la ventana):

| Ventana | Alto de la página | Pantallas hoy | Máximo (7) |
|---|---|---|---|
| 390×844 (celular) | 8.040 px | **9,5** | 5.908 px |
| 1366×768 (notebook) | 5.852 px | **7,6** | 5.376 px |
| 768×1024 (tablet) | 6.628 px | 6,5 | 7.168 px |
| 1440×900 (computador) | 5.852 px | 6,5 | 6.300 px |

La página muestra 527 palabras. Las secciones que más ocupan en el celular, después del hero (1.318 px), son rubros (1.176), cómo funciona (1.072), dolores (862) y contadores (812).

## User Scenarios & Testing *(mandatory)*

### US-1: Recorro la página sin cansarme (P1)

Como dueño de un negocio que mira la landing en el celular, quiero llegar al final en pocas pantallas, para entender la propuesta y decidir antes de aburrirme.

**Why this priority**: es el pedido central. Cada pantalla de más es una oportunidad de irse antes de instalar.

**Independent Test**: abrir la página a 390×844 y dividir su alto total por 844.

1. **Given** una ventana de 390×844, **When** carga la página con las preguntas cerradas, **Then** mide 7 pantallas o menos, contando la primera y el pie.
2. **Given** la página comprimida, **When** busco los 3 dolores, los 3 resultados, los 3 pasos, los 4 rubros, el bloque de contadores y las 7 preguntas, **Then** están todos.

### US-2: La primera línea me dice algo que me importa (P1)

Como dueño que lleva el stock en un cuaderno o una planilla, quiero que lo primero que lea hable de mi problema, para sentir que esto es para mí.

**Why this priority**: es lo primero que se lee y hoy se gasta en una obviedad.

**Independent Test**: leer la etiqueta sobre el título.

1. **Given** el hero, **When** leo la etiqueta, **Then** dice "Adiós al cuaderno y a la planilla".

### US-3: No me distraigo con un botón que no necesito (P2)

Como visitante, quiero ver solo controles que me acercan a instalar, para no perderme.

**Why this priority**: limpia la página, pero no cambia el mensaje.

**Independent Test**: buscar un control de tema en el encabezado y en el pie.

1. **Given** cualquier ancho de ventana, **When** reviso la página completa, **Then** no hay ningún control para cambiar de tema.
2. **Given** un dispositivo configurado en modo oscuro, **When** abro la página, **Then** la veo en oscuro, sin tener que elegir nada.

### Casos borde

- **Justo 7,0 pantallas**: cumple. El límite es inclusivo.
- **Preguntas abiertas**: abrirlas alarga la página y no cuenta para el límite, porque lo decide el visitante.
- **Celulares bajos (360×640)**: pueden superar las 7 pantallas. El compromiso en 360 px es con 360×800.
- **Alguien que eligió un tema con el botón anterior**: se ignora esa elección y manda la configuración de su dispositivo. Si no, quedaría atrapado en un tema que ya no puede cambiar.
- **Sin JavaScript**: el tema también sigue al dispositivo.
- **Cuando haya testimonios reales**: la página con esa sección debe seguir cumpliendo el límite.

## Requirements *(mandatory)*

### Largo

- **FR-001**: Con las preguntas cerradas, la página completa MUST medir 7 pantallas o menos en 360×800, 390×844, 768×1024, 1366×768 y 1440×900.
- **FR-002**: El texto visible con las preguntas cerradas MUST tener 420 palabras o menos (hoy 527).

### Contenido que se conserva

- **FR-003**: La página MUST conservar los 3 dolores, los 3 resultados, los 3 pasos, los 4 rubros, los 4 puntos de credibilidad, el bloque de contadores, las 7 preguntas y los 3 botones "Pruébala gratis".
- **FR-004**: Cada dolor MUST mostrarse junto a su resultado, en una sola sección de 3 pares y en el orden de la spec 005.
- **FR-005**: El contenido MUST NOT esconderse para ganar espacio: fuera de las preguntas y del recorrido de capturas, que ya existen, nada queda detrás de un clic, una pestaña o un deslizamiento lateral.
- **FR-006**: Ningún texto visible MUST medir menos de 14 px, y los botones MUST conservar al menos 44 px de alto.

### Mensaje

- **FR-007**: La etiqueta del hero MUST decir "Adiós al cuaderno y a la planilla".
- **FR-008**: La expresión "negocios con bodega" MUST NOT aparecer en el texto visible. El título de rubros pasa a "Así se usa en tu rubro".

### Tema

- **FR-009**: La página MUST NOT tener ningún control para cambiar de tema, ni en el encabezado ni en el pie.
- **FR-010**: El tema MUST seguir la configuración del dispositivo, con o sin JavaScript, y MUST ignorar cualquier elección guardada antes.
- **FR-011**: El encabezado MUST contener solo logo, "Ingresar" y "Pruébala gratis".

### Relación con la spec 005

- **FR-012**: Los requisitos de la spec 005 que no figuran en esta tabla MUST seguir cumpliéndose.

| Spec 005 | Qué cambia |
|---|---|
| FR-002 (3 dolores y 3 resultados) | Se mantiene, pero en 3 pares dentro de una sección (FR-004) |
| FR-008 (orden) | Nuevo orden: encabezado, hero, credibilidad, dolores con resultados, cómo funciona, rubros, contadores, testimonios (solo si hay reales), preguntas, cierre y pie |
| FR-009 (se conserva el modo claro/oscuro) | Se conservan ambos temas, sin botón (FR-009, FR-010) |
| FR-010 (encabezado) | Reemplazado por FR-011 |
| Contrato de mensaje | Cambian la etiqueta y el título de rubros. Los demás textos solo se acortan |

## Qué se comprime

Guía para el plan; los límites que mandan son FR-001 y FR-002. Los títulos aprobados en la spec 005 no cambian.

| Sección | Compresión propuesta |
|---|---|
| Credibilidad | Quedan los 4 títulos; se quitan sus descripciones |
| Dolores y resultados | Una sección en vez de dos: "«¿Queda?» Y hay que ir a la bodega a mirar" junto a "Cuánto tienes" |
| Cómo funciona | 3 pasos con una línea de apoyo cada uno, sin introducción |
| Rubros | 4 filas compactas, sin introducción |
| Contadores | Título, 3 razones y botón; se quita el párrafo, que repite las razones |
| Cierre | Título, botón y nota; se quita la bajada |
| Pie | Logo, enlaces y una línea final |

## Success Criteria *(mandatory)*

**Auto** = lo comprueba un script o una prueba de navegador. **Manual** = requiere a una persona.

| ID | Criterio | Tipo | Cubre |
|---|---|---|---|
| SC-001 | Alto de la página ÷ alto de la ventana ≤ 7,0 en las 5 ventanas de FR-001 | Auto | FR-001 |
| SC-002 | 420 palabras visibles o menos con las preguntas cerradas | Auto | FR-002 |
| SC-003 | Conteo exacto: 3 pares, 3 pasos, 4 rubros, 4 puntos de credibilidad, 1 bloque de contadores, 7 preguntas, 3 botones de instalar | Auto | FR-003 |
| SC-004 | Los 3 pares tienen el dolor y el resultado del contrato, en orden | Auto | FR-004 |
| SC-005 | Los únicos elementos que ocultan contenido son las 7 preguntas y el recorrido; ninguna sección se desplaza de lado | Auto | FR-005 |
| SC-006 | 0 textos visibles bajo 14 px y 0 botones bajo 44 px de alto, a 390 y 1366 px | Auto | FR-006 |
| SC-007 | La etiqueta y el título de rubros son los definidos; 0 apariciones de "negocios con bodega" | Auto | FR-007, FR-008 |
| SC-008 | 0 controles de tema; el encabezado tiene exactamente logo, "Ingresar" y "Pruébala gratis" | Auto | FR-009, FR-011 |
| SC-009 | Con el dispositivo en oscuro se ve oscura y en claro, clara: con JavaScript, sin él y con una elección anterior guardada | Auto | FR-010 |
| SC-010 | La verificación de la spec 005 pasa completa, ajustada solo en lo que indica la tabla de FR-012 | Auto | FR-012 |
| SC-011 | Lighthouse móvil: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 | Auto | Principio VI |
| SC-012 | El owner recorre la página en su celular y confirma que ya no la siente extensa y que no falta nada importante | Manual | US-1 |

**Hueco declarado**: SC-001 mide el largo, no si más gente llega al final. La landing no tiene medición y la constitución la prohíbe sin aprobación.

**Trazabilidad**: cada prueba lleva el FR que cubre. El verificador existente falla si un FR queda sin prueba ni revisión manual.

## Constitution Check (landing v1.2.0)

No requiere enmienda. El Principio V exige contraste AA en ambos temas: sigue vigente, porque los dos temas se conservan. El Principio I sigue vigente en todo texto que se acorte: acortar no puede volver falsa una frase ni quitar "En planes pagados".

## Assumptions

- **S-1**: "Máximo 7 scroll" significa 7 pantallas de alto en total, contando la primera. Es la lectura más exigente.
- **S-2**: Se quita el botón, no el tema oscuro. Quien usa su celular en oscuro sigue viendo la página en oscuro.
- **S-3**: "Me gusta el contenido" significa que no se elimina ninguna sección ni idea: se acortan textos, se quitan repeticiones y se ajustan espacios.
- **S-4**: "Hecho para negocios con bodega", el título de rubros, tiene el mismo problema que la etiqueta, así que también cambia.

## Fuera de alcance

- Cambiar el título principal, la bajada o las respuestas de las preguntas.
- Colores, tipografía, capturas o animaciones nuevas.
- Eliminar el tema oscuro o elegir uno fijo.
- Destinos, dominio, redirección y bloqueo de publicación: siguen como en la spec 005.
- Cambios en almaceo.cl.

## Aclaraciones

### Resueltas con evidencia (2026-12-23)

- **P: ¿En qué pantallas se excede hoy?** R: En celular (9,5) y en notebook de 768 px de alto (7,6). En tablet y en 1440×900 ya cumple.
- **P: ¿El pie y la primera pantalla cuentan?** R: Sí, ambos (S-1).
- **P: ¿Las preguntas se miden abiertas o cerradas?** R: Cerradas, que es como carga la página.
- **P: ¿Basta con achicar letras y márgenes?** R: No. FR-006 pone un mínimo legible y FR-002 obliga a recortar palabras.
