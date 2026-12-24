# Tasks: Landing de Almaceo comprimida

**Input**: Design documents from `specs/006-compact-landing/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/compact-page.md](./contracts/compact-page.md), [quickstart.md](./quickstart.md)

**Tests**: incluidos, porque la spec marca sus criterios como Auto. Se escriben primero y deben fallar antes de implementar.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: se puede hacer en paralelo (archivos distintos, sin dependencias pendientes).
- **OWNER**: solo la puede hacer el owner.

Reglas comunes:

- Los textos se copian literales de `specs/006-compact-landing/contracts/compact-page.md`.
- Las tareas que tocan `src/content/landing.ts` o `scripts/verify-landing.mjs` van en serie.
- Los FR de esta spec se escriben `006/FR-0xx` en las pruebas, para no confundirlos con los de la 005.

---

## Phase 1: Setup

- [X] T001 Crear la rama `006-compact-landing` desde `005-landing-almaceo` y confirmar con `git status` que los únicos cambios son `specs/006-compact-landing/` y `.specify/feature.json`

---

## Phase 2: Foundational (bloquea todas las historias)

**Purpose**: que el verificador pueda revisar dos specs a la vez

- [X] T002 [P] Crear `specs/006-compact-landing/manual-review.md` con la misma tabla de la spec 005 y las filas sin fecha SC-011 (Lighthouse) y SC-012 (el owner recorre la página en su celular)
- [X] T003 En `scripts/verify-landing.mjs`, hacer que la trazabilidad revise las dos specs por separado: los `FR-0xx` sueltos cuentan para la 005 y los `006/FR-0xx` para la 006, tanto en `check()` como en los títulos de `tests/browser/*.spec.ts` y en cada `manual-review.md`. Confirmar que la 005 sigue dando el mismo resultado y que la 006 aparece sin cubrir (depende de T002)

**Checkpoint**: `npm run verify -- --local` sin fallas; los 12 FR de la 006 salen pendientes.

---

## Phase 3: User Story 1 - Recorro la página sin cansarme (P1) 🎯 MVP

**Goal**: la página mide 7 pantallas o menos y conserva todo el contenido.

**Independent Test**: a 390×844, alto de la página ÷ 844 ≤ 7,0, con 3 pares, 3 pasos, 4 rubros, 4 puntos de credibilidad, contadores, 7 preguntas y 3 botones de instalar.

### Tests for User Story 1

- [X] T004 [P] [US1] Crear `tests/browser/compact.spec.ts` con: SC-001 `[006/FR-001]` (alto ÷ ventana ≤ 7,0 en 360×800, 390×844, 768×1024, 1366×768 y 1440×900), SC-002 `[006/FR-002]` (≤ 420 palabras visibles en `<main>`), SC-005 `[006/FR-005]` (nada con texto oculto fuera de `details` y `[data-carousel]`, salvo los avisos para lector de pantalla; nada se desplaza de lado) y SC-006 `[006/FR-006]` (texto ≥ 14 px; `button`, `summary` y enlaces con forma de botón ≥ 44 px de alto, a 390 y 1366 px). Confirmar que SC-001, SC-002 y SC-006 fallan
- [X] T005 [US1] En `scripts/verify-landing.mjs`, agregar SC-003 `006/FR-003` (conteos exactos) y SC-004 `006/FR-004` (los 3 pares, en orden, contra una lista fija del contrato, con `data-pain` y `data-result`). Ajustar la 005 solo en lo que indica la tabla de FR-012: SC-002 lee los pares desde `problems` y SC-008 usa el orden nuevo, sin `benefits`

### Implementation for User Story 1

- [X] T006 [US1] En `src/content/landing.ts`: convertir `problems.items` en exactamente 3 pares `{ pain, result }` con los textos e íconos actuales, "Con Almaceo lo sabes" como línea bajo el título, y eliminar `benefits`; dejar credibilidad con ícono y título; quitar las introducciones de pasos y rubros, el párrafo de contadores y la bajada del cierre; acortar los 3 pasos según el contrato
- [X] T007 [US1] En `src/components/sections/Problems.tsx`, mostrar una tarjeta por par: arriba el dolor (`data-pain`, ícono naranja), una línea, y abajo el resultado (`data-result`, ícono y título en color primario, para que pese más). 1 columna y 3 desde 1024 px. Eliminar `src/components/sections/Benefits.tsx` y su uso en `src/app/page.tsx` (depende de T006)
- [X] T008 [P] [US1] En `src/app/globals.css`, cambiar `--spacing-section` a `clamp(2.5rem, 4vw, 3.5rem)`; en `src/components/ui/Section.tsx`, separar título y contenido 24 px en celular y 32 px desde 768 px
- [X] T009 [P] [US1] En `src/components/sections/Credibility.tsx`, mostrar solo ícono y título, en 2 columnas en celular y 4 desde 1024 px, con 24 px de relleno vertical (depende de T006)
- [X] T010 [P] [US1] En `src/components/sections/HowItWorks.tsx`, poner en celular el número a la izquierda del texto y quitar el segundo ícono; desde 768 px, 3 columnas centradas como hoy (depende de T006)
- [X] T011 [P] [US1] En `src/components/sections/UseCases.tsx`, poner en celular el ícono a la izquierda y 16 px de relleno; desde 1024 px, 4 columnas (depende de T006)
- [X] T012 [P] [US1] Reducir relleno y quitar los textos eliminados en `src/components/sections/Accountants.tsx`, `src/components/sections/FinalCta.tsx` y `src/components/sections/Faq.tsx`; cada pregunta conserva al menos 44 px de alto (depende de T006)
- [X] T013 [P] [US1] En `src/components/sections/Hero.tsx`, bajar el relleno inferior a 32 px en celular y 48 px en computador, y la separación con el teléfono a 32 px bajo 1024 px. En `src/components/sections/ScreensCarousel.tsx`, dar 44 px de alto al botón de pausa y a los indicadores, sin agrandar los puntos (research R5)
- [X] T014 [P] [US1] En `src/components/sections/Footer.tsx`, poner los enlaces en una línea y reducir el relleno

**Checkpoint**: SC-001 a SC-006 pasan. Si 360×800 supera 7,0, se ajusta el espacio, nunca el tamaño de letra.

---

## Phase 4: User Story 2 - La primera línea me dice algo que me importa (P1)

**Goal**: la etiqueta del hero habla del problema del visitante.

**Independent Test**: la etiqueta dice "Adiós al cuaderno y a la planilla".

- [X] T015 [US2] En `scripts/verify-landing.mjs`, agregar SC-007 `006/FR-007` y `006/FR-008`: etiqueta y título de rubros exactos, y 0 apariciones de "negocios con bodega" en el texto visible. Confirmar que falla
- [X] T016 [US2] En `src/content/landing.ts`, poner `hero.eyebrow` "Adiós al cuaderno y a la planilla" y `useCases.title` "Así se usa en tu rubro"

**Checkpoint**: SC-007 pasa.

---

## Phase 5: User Story 3 - No me distraigo con un botón que no necesito (P2)

**Goal**: sin botón de tema; la página sigue al dispositivo.

**Independent Test**: no hay control de tema, y la página se ve oscura en un dispositivo en modo oscuro.

- [X] T017 [US3] En `scripts/verify-landing.mjs`, agregar SC-008 `006/FR-009` y `006/FR-011` (0 botones de tema; encabezado con logo, "Ingresar" y "Pruébala gratis") y quitar "Modo oscuro" de la comprobación equivalente de la 005. En `tests/browser/compact.spec.ts`, agregar SC-009 `[006/FR-010]` (fondo según el dispositivo: con JavaScript, sin él y con `almaceo-theme` guardado con el valor contrario). En `tests/browser/interaction.spec.ts`, eliminar la prueba del botón de tema. Confirmar que SC-008 y SC-009 fallan
- [X] T018 [US3] Quitar el botón de `src/components/sections/Navbar.tsx` y `src/components/sections/Footer.tsx`; eliminar `src/components/ui/ThemeToggle.tsx` y `src/components/ui/theme.ts`; quitar el script de tema y `suppressHydrationWarning` de `src/app/layout.tsx`, y `themeToggle` y `themeLabel` de `src/content/landing.ts`
- [X] T019 [US3] En `src/app/globals.css`, eliminar el bloque `[data-theme="light"]`, las reglas `.theme-icon-*` y las de `.screen-dark`/`.screen-light` que dependen de `data-theme`; conservar `[data-theme="dark"]`, que usa el bloque de cierre, y la regla `prefers-color-scheme`. Actualizar los comentarios (depende de T018)

**Checkpoint**: SC-008 y SC-009 pasan.

---

## Phase 6: Polish

- [X] T020 En `scripts/verify-landing.mjs`, registrar SC-010 `006/FR-012`: pasa solo si ninguna comprobación automática de la spec 005 falla. Ejecutar `npm run lint` y `npm run verify -- --local`: 0 fallas y los 12 FR de la 006 cubiertos
- [X] T021 Revisar capturas de la página completa a 360, 390, 768 y 1366 px, en claro y oscuro: contraste, cortes de línea y que el resultado de cada par destaque sobre el dolor. Corregir lo que haga falta en `src/components/sections/`
- [X] T022 Ejecutar Lighthouse móvil con `npx lighthouse` y registrar los puntajes en `specs/006-compact-landing/manual-review.md`: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [X] T023 Reiniciar http://localhost:3000 con la versión nueva, según `specs/006-compact-landing/quickstart.md`, para que el owner la revise
- [ ] T024 **OWNER** Recorrer la página en el celular y confirmar que ya no se siente extensa ni falta nada importante (SC-012, `specs/006-compact-landing/manual-review.md`)

---

## Dependencies & Execution Order

```text
Phase 1 ─► Phase 2 ─► US1 ─► US2 ─► US3 ─► Phase 6
```

- **US2 y US3** no dependen de US1. Van en serie porque comparten `landing.ts` y el verificador.
- **T006** bloquea T007 y T009 a T012.
- **Publicación**: sigue las condiciones de la spec 005. Esta spec no las cambia.

## Parallel Opportunities

```text
US1, tras T006:  T008 · T009 · T010 · T011 · T012 · T013 · T014
```

## Implementation Strategy

1. **MVP**: Phases 1, 2 y US1. Ya resuelve el largo de la página.
2. **US2 y US3**: cambios cortos sobre la misma base.
3. **Cierre**: Phase 6 y revisión del owner en http://localhost:3000.

## Cobertura de requisitos

| FR | Tareas | FR | Tareas |
|----|--------|----|--------|
| FR-001 | T004, T007 a T014 | FR-007 | T015, T016 |
| FR-002 | T004, T006 | FR-008 | T015, T016 |
| FR-003 | T005, T006 | FR-009 | T017, T018 |
| FR-004 | T005, T006, T007 | FR-010 | T017, T018, T019 |
| FR-005 | T004 | FR-011 | T017, T018 |
| FR-006 | T004, T012, T013 | FR-012 | T005, T017, T020 |
