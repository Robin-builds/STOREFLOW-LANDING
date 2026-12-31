# Tasks: Landing para quien no conoce Almaceo

**Input**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md), [contracts/page.md](./contracts/page.md)

Versión corta (principio IV, Simplicidad). Rutas relativas a la raíz del repo. Los textos se copian literales del "Contrato de mensaje" de la spec. **PERMISO**: preguntar antes. **OWNER**: la hace el owner.

## Resguardo y base

- [X] T001 **PERMISO** (FR-018) Confirmar que `origin/main` es `2fc3233`, crear la etiqueta `git tag -a landing-v1 2fc3233 -m "Landing publicada al 2026-12-30"` y subirla. Va antes de cualquier cambio
- [X] T002 En `.specify/memory/constitution.md`, PATCH 1.3.2: el principio II cita "Prueba un mes gratis"

## Página

- [X] T003 [US1] [US2] [US3] [US4] En `src/content/landing.ts`: todos los textos del contrato, `URLS.install` a Google Play, 10 rubros sin ícono y `founder.active: true` (se apaga con `false`)
- [X] T004 [P] [US2] [US3] [US4] En `src/components/sections/`: crear `TryIt.tsx`, `Attributes.tsx` (2 columnas), `MonthPlan.tsx` y `Founder.tsx` (devuelve `null` si está apagado; botón secundario); borrar `Credibility.tsx` y `WebPanel.tsx`. En `src/components/ui/Button.tsx`, aceptar `cta="founder"`
- [X] T005 [US1] [US2] En `src/app/page.tsx`, el orden de `contracts/page.md`; en `src/app/opengraph-image.tsx`, la línea inferior usa `finalCta.note`
- [X] T006 Aplicar bajo 640 px la receta de research R4 en `Hero.tsx`, `Problems.tsx`, `UseCases.tsx`, `HowItWorks.tsx`, `Faq.tsx`, `FinalCta.tsx` y `src/components/ui/Section.tsx`

## Comprobación

- [X] T007 En `tests/browser/landing.spec.ts` (nuevo), una sola prueba por tema: orden y textos del contrato; 4 botones a Google Play y botón Fundador a `/planes`; enlaces "Ingresar", "Contacto" y privacidad; sin montos, porcentajes, "incomparable", autoría de movimientos ni marca antigua; H1, bajada y botón visibles a 360×800; redirección 308 desde la dirección antigua. En `compact.spec.ts`, 600 palabras sin contar `.sr-only`. Borrar `scripts/verify-landing.mjs` y dejar `npm run verify` como `next build && playwright test`
- [X] T008 Ejecutar `npm run lint` y `npm run verify`; compilar una vez con `founder.active: false`, mirar que no quede hueco y devolverlo a `true`
- [X] T009 **PERMISO** Medir Lighthouse móvil (Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95) y revisar a 360, 768 y 1440 px en claro y oscuro — 2026-12-30: Performance 99, Accessibility 100, SEO 100

## Publicación

- [ ] T010 **PERMISO** Commit, subir la rama y comprobar que la vista previa muestra la nueva y `conoce.almaceo.cl` la actual
- [ ] T011 **OWNER** Revisar la vista previa en el celular, confirmar los 4 rubros nuevos y corregir la ficha de Google Play (P-2) y el enlace de almaceo.cl (P-1)
- [ ] T012 **PERMISO** Fusionar a `main`, subir y comprobar que los botones abren la ficha y que la dirección antigua redirige

## Orden

T001 → T002 → T003 → T004 y T005 → T006 → T007 → T008 → T009 → T010 → T011 → T012.
