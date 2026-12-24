# Tasks: Rubros ampliados y panel web en la landing

**Input**: Design documents from `specs/007-rubros-panel-web/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/page-changes.md](./contracts/page-changes.md), [quickstart.md](./quickstart.md)

**Tests**: incluidos, porque la spec marca sus criterios como Auto. Se escriben primero y deben fallar antes de implementar.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: se puede hacer en paralelo (archivos distintos, sin dependencias pendientes).
- **OWNER**: solo la puede hacer el owner.

Reglas comunes:

- Los textos se copian literales del contrato de mensaje de `specs/007-rubros-panel-web/spec.md`.
- Las tareas que tocan `src/content/landing.ts` o `scripts/verify-landing.mjs` van en serie.
- Los FR de esta spec se escriben `007/FR-0xx` en las pruebas.

---

## Phase 1: Setup

- [X] T001 Crear la rama `007-rubros-panel-web` desde `006-compact-landing` y confirmar con `git status` que los únicos cambios son `specs/007-rubros-panel-web/` y `.specify/memory/constitution.md` (enmienda 1.3.0)
- [X] T002 En `.specify/memory/constitution.md`, aplicar el PATCH 1.3.1: quitar "Soy contador" de los ejemplos del Principio II y reescribir la justificación del Principio I sin el canal de contadores ("quien instala por una promesa falsa se va y no vuelve"). Ninguna regla cambia. Actualizar el Sync Impact Report y la versión

---

## Phase 2: Foundational (bloquea todas las historias)

- [X] T003 [P] Crear `specs/007-rubros-panel-web/manual-review.md` con la tabla de las specs anteriores y las filas sin fecha SC-002 (FR-003), SC-010 (el owner revisa rubros y panel web) y Lighthouse
- [X] T004 En `scripts/verify-landing.mjs`, admitir una tercera spec con el prefijo `007/`: en la trazabilidad, en las etiquetas de `tests/browser/*.spec.ts` y en las filas manuales. Confirmar que las specs 005 y 006 dan el mismo resultado que antes (depende de T003)

**Checkpoint**: `npm run verify -- --local` sin fallas; los 12 FR de la 007 salen pendientes.

---

## Phase 3: User Story 1 - Me reconozco en mi rubro (P1) 🎯 MVP

**Goal**: 6 rubros, cada uno con su situación y su solución.

**Independent Test**: cada tarjeta de "Así se usa en tu rubro" muestra primero la situación y después qué se hace con Almaceo.

- [X] T005 [US1] En `scripts/verify-landing.mjs`, agregar SC-001 `007/FR-001` y `007/FR-002`: 6 tarjetas con rubro, `data-situation`, solución y `data-pillar` (2, 1, 3, 1, 1, 1) iguales a una lista fija. Ajustar US-3 de la 005 y el conteo de rubros de la 006 a 6. Confirmar que falla
- [X] T006 [P] [US1] En `src/components/ui/Icon.tsx` y el tipo `IconName` de `src/content/landing.ts`, agregar `shirt` (camiseta), `gear` (engranaje), `upload` y `download`, con el mismo trazo de los actuales
- [X] T007 [US1] En `src/content/landing.ts`, llevar `useCases.items` a 6 rubros con `situation` y `description`. Reglas de `data-model.md`: "Una línea, máximo 34 caracteres (cabe a 360 px)" para la situación, e ícono "Distinto en cada rubro" (depende de T006)
- [X] T008 [US1] En `src/components/sections/UseCases.tsx`, mostrar la situación en 14 px y tono suave (`data-situation`) y la solución en tamaño normal y color principal; ícono siempre a la izquierda; 1 columna, 2 desde 640 px y 3 desde 1024 px (depende de T007)

**Checkpoint**: SC-001 pasa.

---

## Phase 4: User Story 2 - No parto de cero ni quedo encerrado (P1)

**Goal**: la página cuenta que hay carga masiva y descarga en el panel web.

**Independent Test**: después de los rubros se lee el bloque "También desde el computador", con "En planes pagados", Carga masiva y Descarga.

- [X] T009 [US2] En `scripts/verify-landing.mjs`, agregar SC-003 `007/FR-004` y `007/FR-005` (textos del bloque iguales al contrato, y `web` justo después de `usecases`), SC-004 `007/FR-006` (0 coincidencias con `.xlsx`, `automátic` y "masiva" junto a "celular") y SC-005 `007/FR-007` (respuesta sobre bodegas y usuarios igual al contrato). Agregar `web` al orden de secciones de la 005. Confirmar que SC-003 y SC-005 fallan
- [X] T010 [US2] En `src/content/landing.ts`, agregar `webPanel` con `label` "En planes pagados", `title` "También desde el computador" y "Exactamente 2" funciones: Carga masiva (`upload`) y Descarga (`download`); actualizar la respuesta sobre bodegas y usuarios (depende de T006)
- [X] T011 [US2] Crear `src/components/sections/WebPanel.tsx` (`data-section="web"`): una tarjeta con la etiqueta sobre el título y las 2 funciones con ícono; título a la izquierda y funciones a la derecha desde 1024 px; sin botón. Agregarlo a `src/app/page.tsx` después de `<UseCases />` (depende de T010)

**Checkpoint**: SC-003, SC-004 y SC-005 pasan.

---

## Phase 5: User Story 3 - "Ingresar" me lleva al sitio de Almaceo (P2)

**Goal**: los tres enlaces "Ingresar" abren almaceo.cl.

**Independent Test**: tocar "Ingresar" en el encabezado, el hero y el pie.

- [X] T012 [US3] En `scripts/verify-landing.mjs`, agregar SC-007 `007/FR-009` y `007/FR-010`: todos los "Ingresar" apuntan a `https://almaceo.cl`, que responde sin error, y "Contacto" a WhatsApp. Reemplazar el destino del panel en la comprobación SC-012 de la 005. Confirmar que falla
- [X] T013 [US3] En `src/content/landing.ts`, reemplazar `URLS.dashboard` por `URLS.website` (`https://almaceo.cl`) y usarlo en el encabezado, `src/components/sections/Hero.tsx` y `src/components/sections/Footer.tsx`

**Checkpoint**: SC-007 pasa.

---

## Phase 6: User Story 4 - La página me habla solo a mí (P2)

**Goal**: no queda nada para contadores.

**Independent Test**: buscar "contador" en la página: 0 resultados.

- [X] T014 [US4] En `scripts/verify-landing.mjs`, agregar SC-006 `007/FR-008` (0 apariciones de "contador" en el HTML); quitar `accountants` del orden de secciones y del conteo de la 006, y cambiar SC-012 "Soy contador" de la 005 por "Contacto". En `specs/005-landing-almaceo/manual-review.md`, la fila SC-013 pasa a probar "Contacto". En `tests/browser/interaction.spec.ts`, la prueba de foco usa el botón "+" de una pregunta cerrada (research R5). Confirmar que SC-006 falla
- [X] T015 [US4] Eliminar `src/components/sections/Accountants.tsx`, su uso en `src/app/page.tsx`, y `accountants` y `whatsappContador` de `src/content/landing.ts`; quitar `"accountant"` de `cta` y la mención a "Soy contador" en `src/components/ui/Button.tsx`
- [X] T016 [US4] En `src/components/ui/Icon.tsx` y `IconName`, quitar los íconos que ya nadie usa: `calendar`, `monitor`, `shield`, `notebook` y `check`, confirmando antes con una búsqueda que no quedan usos (depende de T015)

**Checkpoint**: SC-006 pasa.

---

## Phase 7: Polish

- [X] T017 En `tests/browser/compact.spec.ts`, subir el límite a 480 palabras y etiquetar las pruebas de largo y palabras también con `[007/FR-011]` (SC-008). En `src/app/globals.css`, bajar `--spacing-section` a `clamp(2.25rem, 4vw, 3.5rem)`. Meta en 360×800: 6,9 pantallas o menos
- [X] T018 En `scripts/verify-landing.mjs`, registrar SC-009 `007/FR-012`: pasa solo si ninguna comprobación automática de las specs 005 y 006 falla. Ejecutar `npm run lint` y `npm run verify -- --local`: 0 fallas y todos los FR de la 007 cubiertos salvo FR-003, que es manual
- [X] T019 Revisar capturas de la página completa a 360, 390, 768 y 1366 px, en claro y oscuro, y corregir lo que haga falta en `src/components/sections/`
- [X] T020 Comprobar SC-002 y registrarlo en `specs/007-rubros-panel-web/manual-review.md`: que características, búsqueda por código, escaneo, salidas y stock mínimo no estén limitados en Free, según el código de la app y el catálogo de planes
- [X] T021 Ejecutar Lighthouse móvil con `npx lighthouse` y registrarlo en `specs/007-rubros-panel-web/manual-review.md`: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [X] T022 Dejar la versión nueva en http://localhost:3000, según `specs/007-rubros-panel-web/quickstart.md`
- [ ] T023 **OWNER** Revisar los rubros y el bloque del panel web (SC-010, `specs/007-rubros-panel-web/manual-review.md`)

---

## Dependencies & Execution Order

```text
Phase 1 ─► Phase 2 ─► US1 ─► US2 ─► US3 ─► US4 ─► Phase 7
```

- **T006** bloquea T007 y T010.
- **Las 4 historias** son independientes para el visitante, pero van en serie porque comparten `landing.ts` y el verificador.
- **El límite de 7 pantallas** se cumple recién al terminar US4, que libera el espacio de contadores. Entre medio, la prueba de largo puede fallar en 360×800.
- **Publicación**: sigue las condiciones de la spec 005.

## Parallel Opportunities

```text
Phase 2: T003, junto a T002
US1:     T006, junto a T005
Cierre:  T020, junto a T019
```

## Implementation Strategy

1. **MVP**: Phases 1, 2 y US1: los 6 rubros.
2. **US2, US3 y US4**: el panel web, "Ingresar" y la salida de contadores.
3. **Cierre**: Phase 7 y revisión del owner en http://localhost:3000.

## Cobertura de requisitos

| FR | Tareas | FR | Tareas |
|----|--------|----|--------|
| FR-001 | T005, T007 | FR-007 | T009, T010 |
| FR-002 | T005, T007, T008 | FR-008 | T014, T015 |
| FR-003 | T007, T020 | FR-009 | T012, T013 |
| FR-004 | T009, T010, T011 | FR-010 | T012 |
| FR-005 | T009, T010, T011 | FR-011 | T017 |
| FR-006 | T009, T010 | FR-012 | T005, T009, T012, T014, T018 |
