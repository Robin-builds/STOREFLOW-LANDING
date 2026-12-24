# Tasks: Landing de Almaceo enfocada en propuesta de valor

**Input**: Design documents from `specs/005-landing-almaceo/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: incluidos, porque la spec los exige (SC marcados Auto y verificador de trazabilidad). En cada historia la comprobación se escribe primero y debe fallar antes de implementar.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: se puede hacer en paralelo (archivos distintos, sin dependencias pendientes).
- **OWNER**: solo la puede hacer o aprobar el owner. El agente no la marca hecha por su cuenta.

Reglas comunes:

- El copy se copia literal de [contracts/landing-content.md](./contracts/landing-content.md). Si un texto no calza, se cambia primero el contrato.
- Todas las tareas que tocan `src/content/landing.ts` van en serie, nunca en paralelo.
- Antes de instalar o ejecutar `npx` se pide confirmación (constitución, Flujo de desarrollo).
- **No se fusiona a `main` antes de T049**: `main` despliega a producción.

---

## Phase 1: Setup

**Purpose**: rama, aprobaciones y reglas vigentes

- [X] T001 Crear la rama `005-landing-almaceo` desde `main` (`git switch -c 005-landing-almaceo`) y confirmar con `git status` que los únicos cambios son `specs/005-landing-almaceo/`
- [X] T002 **OWNER** Aprobar: (a) la enmienda 1.2.0, (b) el contrato y el copy marcado "propuesto" en `specs/005-landing-almaceo/contracts/landing-content.md`, (c) las 5 decisiones de `specs/005-landing-almaceo/plan.md`, (d) P-1: `@playwright/test` como devDependency
- [X] T003 Aplicar la enmienda 1.2.0 en `.specify/memory/constitution.md` (depende de T002a): título "Almaceo Landing Constitution"; en el Principio I agregar "MUST NOT afirmarse que la app muestra quién hizo cada movimiento mientras no lo muestre" y "Toda función que el plan Free no incluya MUST indicarlo en el mismo bloque"; actualizar el Sync Impact Report, la versión a 1.2.0 y `Last Amended`

---

## Phase 2: Foundational (bloquea todas las historias)

**Purpose**: verificador, guarda, marca y destinos, que cruzan toda la página

- [X] T004 Crear `scripts/verify-landing.mjs` (Node, sin dependencias; importa `URLS` y `landing` desde `../src/content/landing.ts`, probado con Node 22.19): ejecuta `next build`, arranca `next start` en un puerto libre, descarga `/`, registra comprobaciones con `check(sc, [frs], fn)`, muestra un resumen, cierra siempre el servidor que arrancó y sale con código distinto de 0 si algo falla. Admite `--local` como lo define `contracts/verification.md`
- [X] T005 En `scripts/verify-landing.mjs`, agregar la trazabilidad (research R5): leer los `FR-0xx` de `specs/005-landing-almaceo/spec.md` y las filas con fecha de `specs/005-landing-almaceo/manual-review.md`; fallar nombrando cada FR sin cubrir. Si existe `playwright.config.ts`, ejecutar también las pruebas de `tests/browser/` y contar los `[FR-0xx]` de sus títulos solo si todas pasan. Lo automático no basta para FR-017 ni FR-019, que exigen fila manual. Con `--local`, los FR sin cubrir se listan como pendientes
- [X] T006 [P] Crear `specs/005-landing-almaceo/manual-review.md` con la tabla `SC | FR | Fecha | Quién revisó | Evidencia` y filas sin fecha para SC-003 (FR-003), SC-012 (FR-017: la política es la de Almaceo), US-3 (cada rubro conecta con su pilar), SC-013 (FR-014), SC-015 (FR-018, FR-019) y SC-019 (FR-001)
- [X] T007 [P] Crear `scripts/gate-publish.mjs` según `contracts/destinations-and-gates.md`: solo con `VERCEL_ENV=production` pide `URLS.googlePlay` con `&hl=es_CL&gl=CL`, `URLS.privacyPolicy` y `URLS.site`; si alguna no responde 200 (o hay error de red) sale con 1 y dice cuál. En otro entorno sale con 0 sin consultar
- [X] T008 En `package.json`: `"build": "node scripts/gate-publish.mjs && next build"` y `"verify": "node scripts/verify-landing.mjs"` (depende de T004 y T007)
- [X] T009 En `scripts/verify-landing.mjs`, agregar SC-014 (marcas antiguas en el HTML completo, `/sitemap.xml`, `/robots.txt` y `URLS.site`), SC-008 (orden de `data-section` y contenido del encabezado) y SC-012 (href exactos y respuesta < 400 de panel, planes y privacidad); confirmar que las tres **fallan** hoy
- [X] T010 En `src/content/landing.ts`, reescribir `URLS` según `data-model.md`: `site` `https://conoce.almaceo.cl`, `googlePlay` `https://play.google.com/store/apps/details?id=cl.almaceo.app`, `WHATSAPP_NUMBER` `56957596588`, mensajes que nombran Almaceo, `dashboard` `https://almaceo.cl/dashboard`, `plans` `https://almaceo.cl/planes`, `privacyPolicy` `https://almaceo.cl/privacidad` (A-4 por confirmar). Eliminar `chileapps` y `webAppLogin`, y pasar sus usos en `landing.ts`, `src/components/sections/Hero.tsx` y `src/components/sections/Footer.tsx` a `URLS.dashboard` o quitarlos
- [X] T011 En `src/content/landing.ts`, reemplazar "StoreFlow" por "Almaceo" en todos los textos y comentarios, `brand.wordmark` a `{ first: "ALMA", second: "CEO", accessibleName: "Almaceo" }`, y aplicar los textos de `meta`, `a11y.home`, `carousel.regionLabel` y `footer` del contrato, y la descripción de "Hecho en Chile" sin chileapps.cl (byline "Almaceo · Hecho en Chile", ingreso "Ingresar")
- [X] T012 [P] En `src/app/globals.css`, agregar el token `--wordmark-ceo` en los 3 bloques de tema (oscuro `var(--brand-orange)`; claro y claro sin JS `#b45309`) y `--color-wordmark-ceo: var(--wordmark-ceo)` en `@theme inline`
- [X] T013 En `src/components/ui/Logo.tsx`, usar `text-wordmark-ceo` en la segunda parte del wordmark y actualizar el comentario (depende de T011 y T012)
- [X] T014 [P] En `src/components/ui/theme.ts`, cambiar `THEME_STORAGE_KEY` a `"almaceo-theme"` (research R8)
- [X] T015 [P] Renombrar con `git mv` `public/brand/storeflow-icon.svg` a `public/brand/almaceo-icon.svg`, poner `aria-label="Almaceo"` y corregir su comentario y el de `src/components/ui/BrandIcon.tsx`
- [X] T016 [P] En `src/app/layout.tsx`, tomar `openGraph.siteName` de `landing.brand.wordmark.accessibleName`
- [X] T017 En `src/components/sections/Footer.tsx`, mostrar el byline como texto sin enlace y agregar `data-section="footer"` (depende de T010 y T011)
- [X] T018 [P] En `src/components/ui/Section.tsx`, agregar la prop `section: string` y pintarla como `data-section`; en `src/components/ui/Button.tsx`, agregar la prop opcional `cta?: "install" | "accountant"` y pintarla como `data-cta`
- [X] T019 Agregar `data-section` en `src/components/sections/`: `Navbar.tsx` (header), `Hero.tsx` (hero), `Credibility.tsx` (credibility), `Problems.tsx` (problems), `Benefits.tsx` (benefits), `HowItWorks.tsx` (how), `UseCases.tsx` (usecases), `Accountants.tsx` (accountants), `Testimonials.tsx` (testimonials), `Faq.tsx` (faq) y `FinalCta.tsx` (final); depende de T018
- [X] T020 En `scripts/verify-landing.mjs`, agregar SC-016: petición con `Host: storeflow-landing-eight.vercel.app` a `/ruta?x=1` → 308 con `Location` en el host de `URLS.site` y la misma ruta y query; con otro host, 200 en `/`. Usar `node:http`, porque `fetch` no deja fijar `Host`. Confirmar que falla
- [X] T021 En `next.config.ts`, agregar `redirects()` (research R1): `source: "/:path*"`, `has: [{ type: "host", value: "storeflow-landing-eight.vercel.app" }]`, `permanent: true`, destino en el host de `URLS.site`. Probar el import desde `./src/content/landing`; si el build no lo admite, escribirlo literal con un comentario

**Checkpoint**: `npm run verify -- --local` pasa SC-008, SC-012 (href), SC-014 y SC-016; los demás FR salen como pendientes. La página conserva el layout.

---

## Phase 3: User Story 1 - Entiendo qué gano y lo instalo (P1) 🎯 MVP

**Goal**: la primera pantalla dice qué problema resuelve Almaceo y los tres botones llevan a su ficha de Google Play.

**Independent Test**: abrir a 390×844, leer H1, bajada y botón sin desplazarse; los 3 botones tienen el mismo destino.

### Tests for User Story 1

- [X] T022 [US1] En `scripts/verify-landing.mjs`, agregar SC-001 (H1 exacto y ausente de `contracts/almaceo-inicio-snapshot.txt`), SC-005 (nota del hero), SC-010 (los 3 `data-cta="install"`), SC-011 (ficha 200 sin sesión) y la parte automática de SC-015 (existen los archivos de `hero.screens` y no aparece "Captura pendiente"); confirmar que SC-001 y SC-005 fallan
- [X] T023 [US1] Si P-1 fue aprobada: instalar `@playwright/test` como devDependency (pedir confirmación), crear `playwright.config.ts` con `channel: "chrome"` para no descargar otro navegador, `webServer` que arranca `next start` en el puerto 3100 sobre un build ya hecho, y el script `"test:browser": "playwright test"` en `package.json`. Si fue rechazada: agregar filas de SC-009 (FR-009) y SC-017 (US-1) a `specs/005-landing-almaceo/manual-review.md`, marcar ambos SC como Manual en `spec.md` y omitir T024 y T025
- [X] T024 [P] [US1] En `tests/browser/layout.spec.ts`, probar SC-017: sin scroll horizontal a 360, 768 y 1440 px; a 390×844 el H1, la bajada y "Pruébala gratis" del hero quedan completos en pantalla
- [X] T025 [P] [US1] En `tests/browser/interaction.spec.ts`, probar SC-009, con `[FR-009]` en el título de cada prueba. Con teclado: pausar y reanudar el recorrido, indicadores, cambio de tema, enlace de salto, abrir y cerrar preguntas, y resaltado al enfocar una tarjeta (spec 004). Con JavaScript desactivado: primera captura visible y preguntas que abren y cierran

### Implementation for User Story 1

- [X] T026 [US1] En `src/content/landing.ts`, aplicar los textos del hero y del cierre del contrato. Las `screens` quedan en 5 (`inicio`, `escanear`, `movimiento`, `alerta-stock`, `historial`) con sus leyendas de máximo 32 caracteres; se elimina la entrada `bodega.png`
- [X] T027 [US1] En `src/components/sections/Hero.tsx`, agregar `cta="install"` al botón principal, `data-hero-note` a la nota, y que la línea de ingreso use `URLS.dashboard` con el aviso de pestaña nueva
- [X] T028 [P] [US1] Agregar `cta="install"` al botón "Pruébala gratis" en `src/components/sections/Navbar.tsx` y `src/components/sections/FinalCta.tsx`
- [X] T029 [US1] Eliminar `public/screens/inicio.png` (muestra StoreFlow) y `public/screens/bodega.png` (función pagada); la primera pantalla muestra "Captura pendiente" hasta T042. Las otras 4 capturas no muestran la marca y se conservan hasta recibir las nuevas: SC-015 las rechaza por su huella. Cambiar también el ejemplo "bodega.png" del comentario de `src/components/sections/PhoneMockup.tsx`

**Checkpoint**: MVP revisable en la vista previa. **No es publicable**: las demás secciones aún afirman cosas que Free no cumple.

---

## Phase 4: User Story 2 - Lo prometido como gratis es gratis (P1)

**Goal**: tres dolores y tres resultados sostenidos por funciones Free; toda función de pago lo dice en su bloque.

**Independent Test**: contrastar cada función mencionada con FR-004 y completar los 3 pilares en una cuenta Free.

### Tests for User Story 2

- [X] T030 [US2] En `scripts/verify-landing.mjs`, agregar SC-002 (títulos de `problems` y `benefits` iguales a una lista fija del contrato, en orden, y las palabras "stock", "mínimo" e "historial" en los resultados 1, 2 y 3), SC-004 (términos de pago con "En planes pagados" en el bloque), SC-006 (lista prohibida, solo en texto visible, `alt`, `aria-label` y metadatos) y SC-007 (secuencias de 9 palabras contra la copia, sin la sección `faq`); confirmar que fallan

### Implementation for User Story 2

- [X] T031 [US2] Consultar los planes en producción, solo lectura y con autorización del owner; resultado en A-2 de `specs/005-landing-almaceo/spec.md`. Free admite 2 usuarios: se corrigió la pregunta sobre bodegas y usuarios. Free muestra 90 días de historial: el owner decidió aclararlo en la pregunta sobre el costo (FR-022)
- [X] T032 [US2] En `src/content/landing.ts`, reemplazar `credibility`, `problems` (exactamente 3), `benefits` (exactamente 3) y `howItWorks` por los del contrato
- [X] T033 [US2] En `src/content/landing.ts`, agregar `link?: Cta` al tipo `Faq` y reemplazar las 7 preguntas; solo la de costo lleva `link` ("Ver planes" → `URLS.plans`), sin montos
- [X] T034 [P] [US2] En `src/components/sections/Problems.tsx` y `src/components/sections/Benefits.tsx`, agregar `data-pillar={i + 1}` a cada `<li>` y quitar `sm:grid-cols-2` para que 3 tarjetas no dejen una huérfana entre 640 y 1023 px
- [X] T035 [P] [US2] En `src/components/sections/Faq.tsx`, pintar `item.link` al final de la respuesta, dentro del mismo `<details>`, con pestaña nueva, `rel="noopener noreferrer"` y el aviso para lector de pantalla

**Checkpoint**: SC-002 y SC-004 pasan. SC-006 y SC-007 pueden seguir fallando solo por textos de rubros y contadores (US3 y US4).

---

## Phase 5: User Story 3 - Me reconozco en mi rubro (P2)

**Goal**: cuatro tarjetas que unen una situación del rubro con un pilar.

**Independent Test**: cada tarjeta nombra una situación y lleva su pilar.

- [X] T036 [US3] En `scripts/verify-landing.mjs`, comprobar [US-3] que `usecases` tiene 4 tarjetas con `data-pillar` 2, 1, 3, 1 (Minimarket, Ferretería, Distribuidora, Bodega) y que título y descripción son iguales a una lista fija del contrato; confirmar que falla
- [X] T037 [US3] En `src/content/landing.ts`, reemplazar `useCases` por el contrato y agregar a cada ítem `pillar: 1 | 2 | 3`
- [X] T038 [US3] En `src/components/sections/UseCases.tsx`, pintar `data-pillar={item.pillar}` en cada `<li>`

**Checkpoint**: la sección de rubros se valida sola.

---

## Phase 6: User Story 4 - Soy contador y quiero recomendarla (P2)

**Goal**: el contador escribe al WhatsApp real de Almaceo.

**Independent Test**: "Soy contador" abre `wa.me/56957596588` con un mensaje que nombra Almaceo.

- [X] T039 [US4] En `scripts/verify-landing.mjs`, ampliar SC-012: `data-cta="accountant"` apunta a `wa.me/56957596588` y su texto decodificado contiene "Almaceo"; confirmar que falla por el atributo ausente
- [X] T040 [US4] En `src/content/landing.ts`, reemplazar `accountants` por el contrato (3 razones, sin reporte web ni autoría)
- [X] T041 [US4] En `src/components/sections/Accountants.tsx`, agregar `cta="accountant"` al botón, que sigue `secondary` (Principio II)

**Checkpoint**: `npm run verify -- --local` completo sin fallos.

---

## Phase 7: Polish y publicación

- [ ] T042 **OWNER** Entregar en `public/screens/` 5 capturas de 1080×2340 de la app Almaceo vigente con cuenta Free: `inicio.png`, `escanear.png`, `movimiento.png`, `alerta-stock.png`, `historial.png`, sin marca antigua ni funciones de pago (FR-019). Confirmar de paso S-4: la primera bodega se crea con la cuenta
- [ ] T043 En `src/content/landing.ts`, escribir el `alt` de cada captura mirando la imagen entregada: solo lo que se ve, sin autoría (depende de T042)
- [ ] T044 Validar en navegador, en claro y oscuro: contraste AA del wordmark en encabezado y pie, `/opengraph-image` con ALMACEO y el H1 nuevo, y la revisión visual de `specs/005-landing-almaceo/quickstart.md`, sección 4
- [ ] T045 Ejecutar Lighthouse móvil con `npx lighthouse` (pedir confirmación) y registrar los puntajes y el comando de SC-018 en `specs/005-landing-almaceo/manual-review.md`: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 (depende de T043)
- [ ] T046 **OWNER** Completar las filas SC-003, SC-012, US-3, SC-013, SC-015 y SC-019 de `specs/005-landing-almaceo/manual-review.md`, con fecha y evidencia
- [ ] T047 **OWNER** Cumplir lo externo de `specs/005-landing-almaceo/contracts/destinations-and-gates.md`: ficha de `cl.almaceo.app` pública, política de privacidad publicada (A-4; si cambia la dirección, actualizar `URLS.privacyPolicy`), y el DNS de `conoce.almaceo.cl` preparado (A-3). Asignar el dominio al proyecto de Vercel justo antes de T048, sin quitar el antiguo: hasta la fusión mostrará la landing de StoreFlow
- [ ] T048 Ejecutar `npm run lint`, `npm run verify` completo (sin `--local`) y, si existe, `npm run test:browser`; todo sin fallos (depende de T042 a T047)
- [ ] T049 Con la aprobación del owner y `conoce.almaceo.cl` ya respondiendo 200, fusionar `005-landing-almaceo` a `main`; comprobar en producción que `https://conoce.almaceo.cl` responde 200 y que la dirección antigua responde 308 hacia ella

---

## Dependencies & Execution Order

```text
Phase 1 ─► Phase 2 ─► US1 ─► US2 ─► US3 ─► US4 ─► Phase 7
```

- **T002** bloquea T003 (a), el copy de T011, T026, T032, T033, T037 y T040 (b, c), y T023 (d).
- **Historias**: independientes en lo funcional, pero comparten `landing.ts` y `verify-landing.mjs`. Con una sola persona o agente van en serie.
- **T042 y T047** son del owner y conviene iniciarlas ya: no dependen del código y son lo que más puede demorar la publicación.

## Parallel Opportunities

```text
Phase 2: T006 · T007                       (tras T001)
Phase 2: T012 · T014 · T015 · T016 · T018  (T016 usa el nombre que fija T011)
US1:     T024 · T025                       (tras T023)
US1:     T028 junto a T027
US2:     T034 · T035                       (tras T032 y T033)
```

## Implementation Strategy

1. **MVP (revisión)**: Phases 1, 2 y US1. Se revisa en la vista previa de Vercel; no se publica.
2. **Contenido completo**: US2, US3 y US4, validando cada checkpoint con `npm run verify -- --local`.
3. **Publicación**: Phase 7, cuando el owner cierre lo externo. La guarda de T007 hace fallar el build de producción si no responden la ficha, la privacidad o la dirección nueva; las otras condiciones las cubren T048 y la revisión antes de fusionar.

## Cobertura de requisitos

| FR | Tareas | FR | Tareas |
|----|--------|----|--------|
| FR-001 | T022, T026, T046 | FR-012 | T010, T022 |
| FR-002 | T030, T032, T034 | FR-013 | T007, T008, T022, T047 |
| FR-003 | T031, T032, T046 | FR-014 | T010, T039, T040, T041, T046 |
| FR-004 | T030, T032, T033 | FR-015 | T009, T010, T027 |
| FR-005 | T022, T026, T027 | FR-016 | T009, T033, T035 |
| FR-006 | T030, T032, T040 | FR-017 | T006, T007, T009, T046, T047 |
| FR-007 | T030, T032, T037, T040 | FR-018 | T009, T011 a T016, T046 |
| FR-008 | T009, T019 | FR-019 | T029, T042, T043, T046 |
| FR-009 | T023, T025 | FR-020 | T009, T010, T047 |
| FR-010 | T009, T019 | FR-021 | T020, T021, T049 |
| FR-011 | T022, T027, T028 | FR-022 | T030, T031, T032 |
