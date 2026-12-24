# Implementation Plan: Rubros ampliados y panel web en la landing

**Branch**: `007-rubros-panel-web` (desde `006-compact-landing`) | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/007-rubros-panel-web/spec.md`

## Summary

Se reemplaza el bloque de contadores por uno del panel web, los rubros pasan de 4 a 6 con dos textos cada uno, y "Ingresar" cambia de destino. Un prototipo medido en el navegador confirma que la página sigue bajo 7 pantallas (research R1). Es casi todo contenido: un componente se borra y otro ocupa su lugar.

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 19.3, CSS

**Primary Dependencies**: Next.js 16.4.5 (App Router), Tailwind CSS 4. Sin dependencias nuevas.

**Storage**: N/A

**Testing**: `npm run verify` (script y Playwright, ya existentes)

**Target Platform**: navegadores modernos, 360 a 1440 px

**Project Type**: landing estática (web)

**Performance Goals**: Lighthouse móvil ≥ 90 / 95 / 95 (hoy 99 / 100 / 100)

**Constraints**: ≤ 7,0 pantallas en 5 ventanas; ≤ 480 palabras; texto ≥ 14 px; AA en ambos temas

**Scale/Scope**: 1 archivo de contenido, 4 componentes, 1 token de espacio, verificador y pruebas

## Constitution Check

*GATE: evaluado contra la v1.3.0, antes de la investigación y después del diseño.*

| Principio | Evaluación | Estado |
|-----------|------------|--------|
| I. Veracidad | Carga masiva y descarga existen en el panel en producción (research R2). El bloque dice "En planes pagados" y habla de planilla, no de subir un Excel. Los rubros usan solo funciones de Free. | ✅ |
| II. Una conversión | Desaparece "Soy contador", una acción que competía. El bloque nuevo no lleva botón. | ✅ |
| III. Contenido separado | Textos y destinos en `landing.ts`. | ✅ |
| IV. Simplicidad | Un componente sale y otro entra. Se borran íconos y atributos sin uso. | ✅ |
| V. Mobile-first y accesible | Mismos patrones de tarjeta y contraste ya medidos. | ✅ |
| VI. Performance | Sin JS ni imágenes nuevas. | ✅ |
| VII. Español de Chile | Tuteo, sin jerga: "planilla" en vez de "CSV". | ✅ |

Sin violaciones. **Limpieza menor (PATCH 1.3.1)**: el Principio II cita "Soy contador" como ejemplo y el I justifica la veracidad por el canal de contadores. Ambos textos quedan obsoletos con FR-008; se actualizan sin cambiar ninguna regla.

## Project Structure

### Documentation (this feature)

```text
specs/007-rubros-panel-web/
├── spec.md · plan.md · research.md · data-model.md · quickstart.md
├── contracts/page-changes.md
├── checklists/requirements.md
└── tasks.md                    # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── app/page.tsx                    # WebPanel en lugar de Accountants
├── app/globals.css                 # --spacing-section: 36 px en celular (antes 40)
├── content/landing.ts              # rubros, panel web, URLS.website; − contadores
└── components/
    ├── sections/Accountants.tsx    # ELIMINADO
    ├── sections/WebPanel.tsx       # NUEVO, ocupa su lugar
    ├── sections/UseCases.tsx       # situación + solución; 3 columnas en computador
    ├── sections/Hero.tsx · Footer.tsx   # "Ingresar" usa URLS.website
    └── ui/Icon.tsx · Button.tsx    # + 4 íconos, − los sin uso; − cta "accountant"

scripts/verify-landing.mjs          # comprobaciones 007; ajustes a 005 y 006
tests/browser/                      # límite de 480 palabras; prueba de foco sin contadores
.specify/memory/constitution.md     # PATCH 1.3.1
```

**Structure Decision**: se conserva la estructura. `WebPanel` es un componente propio porque su forma (título a un lado, dos funciones al otro) no se repite.

## Complexity Tracking

Sin desviaciones.
