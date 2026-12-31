# Implementation Plan: Landing para quien no conoce Almaceo

**Branch**: `008-landing-para-nuevos` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/008-landing-para-nuevos/spec.md`

## Summary

Se guarda la landing publicada como `landing-v1` y se rehace la página sobre el mismo proyecto: textos nuevos en la fuente única de contenido, cuatro secciones nuevas (haz la prueba, atributos, mes gratis y Fundador), 10 rubros compactos y el destino a Google Play. El largo era el riesgo principal (la publicada ya mide 6,89 pantallas de 7 en 360×800); un boceto mostró que con la receta de compactación de research R4 queda en unas 6,45.

## Technical Context

**Language/Version**: TypeScript 5, Node 22.18 o superior (los scripts importan TypeScript)

**Primary Dependencies**: Next.js 16.4.5, React 19.3.0, Tailwind CSS 4. No se agrega ninguna

**Storage**: N/A

**Testing**: Playwright con el Chrome instalado (`tests/browser/`), lanzado con `npm run verify`

**Target Platform**: web estática en Vercel, proyecto `storeflow-landing`; sobre todo celular Android

**Project Type**: sitio estático de una página

**Performance Goals**: Lighthouse móvil: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95

**Constraints**: 7 pantallas o menos en 5 ventanas, 600 palabras o menos, nada escondido, texto de 14 px o más, botones de 44 px o más

**Scale/Scope**: 1 página, 13 bloques contando encabezado y pie

## Constitution Check

*GATE: constitución de la landing 1.3.1. Revisado antes y después del diseño.*

| Principio | Estado | Cómo |
|---|---|---|
| I. Veracidad | Cumple | Promesas contrastadas en la spec; los rubros nuevos usan solo el plan gratis; el verificador prohíbe montos y autoría |
| II. Una conversión principal | Cumple, con enmienda PATCH | Instalar sigue siendo la única primaria. El texto del principio cita "Pruébala gratis": se actualiza a 1.3.2 |
| III. Contenido separado | Cumple | Textos, destinos y el interruptor de Fundador van en `src/content/landing.ts` |
| IV. Simplicidad | Cumple | Sin dependencias, formularios ni medición |
| V. Mobile-first y accesible | Cumple | Se diseña desde 360 px; la compactación no baja los mínimos de texto ni de botones |
| VI. Performance | Cumple | Sin cambios de carga; Lighthouse se vuelve a medir |
| VII. Español de Chile | Cumple | Textos del contrato |

Sin violaciones que justificar.

## Project Structure

### Documentation (this feature)

```text
specs/008-landing-para-nuevos/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/page.md
├── checklists/requirements.md
└── tasks.md              # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── content/landing.ts                 # textos, destinos, interruptor de Fundador
├── app/page.tsx                       # orden de secciones
├── app/opengraph-image.tsx            # línea inferior de la imagen para compartir
├── app/globals.css                    # espaciado entre secciones
├── components/sections/
│   ├── TryIt.tsx                      # nuevo
│   ├── Attributes.tsx                 # nuevo, reemplaza a Credibility.tsx
│   ├── MonthPlan.tsx                  # nuevo, reemplaza a WebPanel.tsx
│   ├── Founder.tsx                    # nuevo
│   ├── Hero.tsx, Problems.tsx, UseCases.tsx, Faq.tsx, PhoneMockup.tsx   # compactación
│   └── Navbar.tsx, HowItWorks.tsx, FinalCta.tsx, Footer.tsx, Testimonials.tsx
├── components/ui/Section.tsx          # relleno y tamaño de título en celular
└── components/ui/Icon.tsx             # se quitan los íconos que dejan de usarse

tests/browser/landing.spec.ts          # comprobaciones de la página
scripts/verify-landing.mjs             # se borra
```

**Structure Decision**: se mantiene el proyecto de una sola página. Los componentes que dejan de usarse se borran; `landing-v1` los conserva.

## Orden de trabajo

Ver [tasks.md](./tasks.md). Se sube la etiqueta `landing-v1`, la rama y `main` solo con permiso del owner; `main`, además, con P-1 y P-2 resueltas.

## Complexity Tracking

Sin violaciones de la constitución.
