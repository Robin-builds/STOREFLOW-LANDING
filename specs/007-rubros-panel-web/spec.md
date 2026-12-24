# Feature Specification: Rubros ampliados y panel web en la landing

**Feature Branch**: `007-rubros-panel-web` (parte de `006-compact-landing`, aún sin fusionar)

**Created**: 2026-12-23

**Status**: Implementada. Falta la revisión del owner (SC-010)

**Input**: "Me gusta 'Así se usa en tu rubro', extiéndelo; quita 'Para contadores', no me interesa; el botón 'Ingresar' debe llevar al sitio web; recuerda la carga masiva y la descarga web, disponibles también."

## Problema y usuario

**Usuario**: el mismo de las specs 005 y 006: dueño o dueña de una pyme con bodega que llega sin conocer Almaceo.

**Problema**: la landing gasta espacio en un público que ya no interesa (contadores) y no muestra dos cosas que sí ayudan a decidir: cómo se usa en más rubros, y que no hay que crear los productos uno por uno.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Me reconozco en mi rubro (Priority: P1)

Como dueño de un negocio, quiero ver una situación de mi rubro y cómo la resuelve Almaceo, para creer que me sirve.

**Why this priority**: es la sección que el owner pidió potenciar.

**Independent Test**: leer cada tarjeta de "Así se usa en tu rubro" y encontrar una situación y su solución.

**Acceptance Scenarios**:

1. **Given** la sección de rubros, **When** la reviso, **Then** hay 6 rubros: los 4 actuales más Tienda de ropa y Repuestos.
2. **Given** cualquier rubro, **When** lo leo, **Then** veo primero su situación diaria y después qué hago con Almaceo.

---

### User Story 2 - No parto de cero ni quedo encerrado (Priority: P1)

Como dueño con cientos de productos en una planilla, quiero saber que puedo cargarlos todos de una vez y descargarlos cuando quiera, para no descartar Almaceo por el trabajo de empezar.

**Why this priority**: crear productos uno por uno es una razón de peso para no instalar.

**Independent Test**: encontrar en la página la carga masiva y la descarga, y entender dónde se hacen y en qué plan.

**Acceptance Scenarios**:

1. **Given** la página, **When** llego al bloque del panel web, **Then** leo que puedo cargar muchos productos con una planilla y descargar productos y movimientos.
2. **Given** ese bloque, **When** lo leo, **Then** dice "En planes pagados" y queda claro que se hace desde el computador.

---

### User Story 3 - "Ingresar" me lleva al sitio de Almaceo (Priority: P2)

Como persona que quiere conocer más o entrar a su cuenta, quiero que "Ingresar" me lleve al sitio web, para encontrar todo desde ahí.

**Why this priority**: es un cambio de destino; no afecta la decisión de instalar.

**Independent Test**: tocar "Ingresar" en el encabezado, el hero y el pie.

**Acceptance Scenarios**:

1. **Given** cualquiera de los enlaces "Ingresar", **When** lo toco, **Then** se abre `https://almaceo.cl`.

---

### User Story 4 - La página me habla solo a mí (Priority: P2)

Como dueño de un negocio, no quiero leer mensajes para contadores, para no sentir que la página es para otra persona.

**Why this priority**: libera el espacio que usan las historias 1 y 2.

**Independent Test**: buscar "contador" en la página.

**Acceptance Scenarios**:

1. **Given** la página completa, **When** busco "contador", **Then** no aparece.

### Edge Cases

- **Ventana chica (360×800)**: con todo lo agregado, la página sigue en 7 pantallas o menos.
- **Mi rubro no está**: los 6 rubros son ejemplos; ningún texto dice que Almaceo sirve solo para ellos.
- **Alguien espera subir un archivo de Excel tal cual**: el texto habla de una planilla con plantilla, no de subir un `.xlsx`.
- **Quien ya tiene cuenta**: desde almaceo.cl entra al panel con un toque más.
- **Contacto por WhatsApp**: sigue en el pie para cualquier persona.

## Requirements *(mandatory)*

### Functional Requirements

**Rubros**

- **FR-001**: "Así se usa en tu rubro" MUST mostrar exactamente 6 rubros, en el orden y con los textos del contrato de mensaje.
- **FR-002**: Cada rubro MUST mostrar dos textos distintos: la situación diaria y qué se hace con Almaceo.
- **FR-003**: Lo que promete cada rubro MUST estar incluido en el plan gratis.

**Panel web**

- **FR-004**: La página MUST tener un bloque "También desde el computador" con la carga masiva y la descarga, ubicado después de los rubros.
- **FR-005**: Ese bloque MUST decir "En planes pagados" y MUST dejar claro que ambas se hacen en el panel web.
- **FR-006**: Ningún texto MUST prometer que se sube un archivo `.xlsx`, que la carga es automática ni que se hace desde el celular.
- **FR-007**: La pregunta sobre varias bodegas y usuarios MUST nombrar también la carga masiva entre lo que está en planes pagados.

**Contadores e "Ingresar"**

- **FR-008**: El bloque de contadores MUST desaparecer, junto con "Soy contador" y su mensaje de WhatsApp. La palabra "contador" MUST NOT aparecer en la página.
- **FR-009**: Todos los enlaces "Ingresar" MUST abrir `https://almaceo.cl`.
- **FR-010**: "Contacto" MUST seguir abriendo el WhatsApp de Almaceo.

**Largo y continuidad**

- **FR-011**: La página MUST seguir midiendo 7 pantallas o menos en las 5 ventanas de la spec 006, con 480 palabras visibles o menos.
- **FR-012**: Los requisitos de las specs 005 y 006 que no figuran en esta tabla MUST seguir cumpliéndose.

| Requisito anterior | Qué cambia |
|---|---|
| 005 FR-006 (no afirmar carga desde Excel) | Se permite la carga masiva por planilla, según la constitución 1.3.0 |
| 005 FR-008 y 006 (orden) | Nuevo orden: encabezado, hero, credibilidad, dolores con resultados, cómo funciona, rubros, panel web, testimonios (solo si hay reales), preguntas, cierre y pie |
| 005 FR-014 ("Soy contador" y "Contacto") | Queda solo "Contacto" (FR-010) |
| 005 FR-015 ("Ingresar" al panel) | Reemplazado por FR-009 |
| 005 US-3 y US-4 | US-3 pasa a 6 rubros; US-4 (contadores) se retira |
| 006 FR-002 (420 palabras) | Sube a 480 |
| 006 FR-003 (contenido que se conserva) | 6 rubros en vez de 4, sin bloque de contadores |

## Contrato de mensaje

**Así se usa en tu rubro**

| Rubro | Situación | Con Almaceo |
|---|---|---|
| Minimarket | Repones productos todos los días. | Revisa qué reponer antes de hacer el pedido. |
| Ferretería | Cientos de códigos en la lista. | Escanea el código en vez de buscar entre nombres parecidos. |
| Distribuidora | Despachos que salen todo el día. | Cada despacho queda anotado con su fecha y su motivo. |
| Bodega | El celular pierde señal adentro. | Registra al fondo de la bodega, aunque no llegue la señal. |
| Tienda de ropa | Un modelo en muchas tallas. | Crea características como talla y color, y mira cuánto queda. |
| Repuestos | Piezas casi iguales entre sí. | Busca por código o escanéalo, y responde si queda. |

**También desde el computador** · En planes pagados

| Función | Texto |
|---|---|
| Carga masiva | Crea todos tus productos de una vez con una planilla. |
| Descarga | Baja productos y movimientos, listos para abrir en Excel. |

**Pregunta sobre bodegas y usuarios**: "El plan gratis incluye 1 bodega y hasta dos usuarios. Más bodegas, más usuarios, panel web, carga masiva y exportar a Excel: En planes pagados."

## Success Criteria *(mandatory)*

### Measurable Outcomes

| ID | Criterio | Tipo | Cubre |
|---|---|---|---|
| SC-001 | Hay 6 rubros y cada uno muestra la situación y la solución del contrato, en orden | Auto | FR-001, FR-002 |
| SC-002 | Lo que promete cada rubro se completa con las funciones del plan gratis | Manual | FR-003 |
| SC-003 | El bloque del panel web está después de los rubros, con sus 2 funciones y "En planes pagados" | Auto | FR-004, FR-005 |
| SC-004 | 0 menciones de ".xlsx", de carga "automática" o de carga masiva "desde el celular" | Auto | FR-006 |
| SC-005 | La pregunta sobre bodegas y usuarios es la del contrato | Auto | FR-007 |
| SC-006 | 0 apariciones de "contador" en la página | Auto | FR-008 |
| SC-007 | Todos los "Ingresar" abren `https://almaceo.cl`, que responde sin error; "Contacto" abre WhatsApp | Auto | FR-009, FR-010 |
| SC-008 | 7,0 pantallas o menos en 360×800, 390×844, 768×1024, 1366×768 y 1440×900, con 480 palabras o menos | Auto | FR-011 |
| SC-009 | La verificación de las specs 005 y 006 pasa completa, ajustada solo en lo que indica la tabla de FR-012 | Auto | FR-012 |
| SC-010 | El owner revisa la página y confirma los rubros y el bloque del panel web | Manual | US-1, US-2 |

## Assumptions

- **S-1**: "Extiéndelo" significa más rubros y más detalle en cada uno. Se agregan Tienda de ropa y Repuestos porque usan funciones que la app ya tiene: características propias y búsqueda por código.
- **S-2**: "El sitio web" es `https://almaceo.cl`, la portada, y no el inicio de sesión del panel, que es el destino actual.
- **S-3**: "La descarga web" es descargar los datos (productos y movimientos) desde el panel web.
- **S-4**: El límite de 7 pantallas de la spec 006 sigue vigente. El espacio sale del bloque de contadores.
- **S-5**: La carga masiva se presenta como función pagada porque almaceo.cl ofrece el panel web desde el plan Standard.

## Fuera de alcance

- Cambios en almaceo.cl, el panel o la app.
- Páginas separadas por rubro.
- Capturas del panel web.
- Montos, medición y versión en inglés.

## Aclaraciones

### Resueltas con evidencia (2026-12-23)

- **P: ¿La carga masiva existe hoy?** R: Sí. Está en producción en el panel web desde el 13 de diciembre: plantilla, vista previa y confirmación. Solo la usa el administrador.
- **P: ¿Se puede subir un archivo de Excel?** R: No directamente. Usa una planilla CSV que se llena en Excel, con 250 productos como máximo por archivo.
- **P: ¿Qué se puede descargar?** R: Productos y movimientos, en planillas que se abren en Excel. El plan gratis no lo incluye.
- **P: ¿La constitución permite mencionarlas?** R: Sí, desde la versión 1.3.0.
