# Implementation Plan: Landing de Almaceo comprimida

**Branch**: `006-compact-landing` (desde `005-landing-almaceo`) | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/006-compact-landing/spec.md`

## Summary

La página baja de 9,5 a unas 6 pantallas en celular con tres movimientos: unir dolores y resultados en una sección de 3 pares, recortar textos de apoyo y reducir el espacio entre secciones. Un prototipo medido en el navegador confirma que cabe (research R1). El botón de tema se elimina junto con todo su código: el tema pasa a depender solo de CSS. No se agrega ningún componente ni dependencia.

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 19.3, CSS

**Primary Dependencies**: Next.js 16.4.5 (App Router), Tailwind CSS 4. Sin dependencias nuevas.

**Storage**: N/A. Se deja de usar `localStorage`.

**Testing**: `npm run verify` (script de la spec 005, ampliado) y Playwright, ya instalado

**Target Platform**: navegadores modernos, 360 a 1440 px

**Project Type**: landing estática (web)

**Performance Goals**: Lighthouse móvil ≥ 90 / 95 / 95 (hoy 97 / 100 / 100). Menos JS que hoy: queda un solo componente de cliente.

**Constraints**: ≤ 7,0 pantallas en 5 ventanas; ≤ 420 palabras; texto ≥ 14 px; botones ≥ 44 px; AA en claro y oscuro

**Scale/Scope**: 1 archivo de contenido, 1 de estilos, `layout.tsx`, 10 secciones; se eliminan 3 archivos

## Constitution Check

*GATE: evaluado contra la v1.2.0, antes de la investigación y después del diseño.*

| Principio | Evaluación | Estado |
|-----------|------------|--------|
| I. Veracidad | Los textos acortados siguen siendo ciertos (contrato, sección 3). Las preguntas, con "En planes pagados" y los 90 días, no se tocan. | ✅ |
| II. Una conversión | Los 3 botones siguen. Hay un control menos compitiendo. | ✅ |
| III. Contenido separado | Textos en `landing.ts`; el espacio entre secciones, en un solo token. | ✅ |
| IV. Simplicidad | Se borra más de lo que se agrega. | ✅ |
| V. Mobile-first y accesible | Ambos temas se conservan. Los controles del recorrido suben a 44 px. | ✅ |
| VI. Performance | Desaparecen el script del `<head>` y un componente de cliente. | ✅ |
| VII. Español de Chile | Tuteo, sin jerga. | ✅ |

Sin violaciones que justificar.

## Project Structure

### Documentation (this feature)

```text
specs/006-compact-landing/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/compact-page.md
├── checklists/requirements.md
└── tasks.md                    # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── globals.css             # --spacing-section menor; tema solo por media query
│   └── layout.tsx              # − script de tema, − suppressHydrationWarning
├── content/landing.ts          # textos del contrato; pares dolor + resultado
└── components/
    ├── ui/ThemeToggle.tsx      # ELIMINADO
    ├── ui/theme.ts             # ELIMINADO
    └── sections/
        ├── Benefits.tsx        # ELIMINADO (se une a Problems)
        ├── Problems.tsx        # 3 pares
        ├── Navbar.tsx · Footer.tsx            # sin botón de tema; pie compacto
        ├── Hero.tsx · Credibility.tsx         # menos espacio; solo títulos
        ├── HowItWorks.tsx · UseCases.tsx      # filas en celular
        ├── Accountants.tsx · Faq.tsx · FinalCta.tsx   # menos texto y espacio
        └── ScreensCarousel.tsx                # controles de 44 px de alto

src/app/page.tsx                # − <Benefits />
scripts/verify-landing.mjs      # comprobaciones de la 006; ajustes a la 005
tests/browser/                  # + compact.spec.ts; interaction.spec.ts sin botón de tema
```

**Structure Decision**: se conserva la estructura actual. `Problems.tsx` pasa a mostrar los pares y `Benefits.tsx` se borra.

## Complexity Tracking

Sin desviaciones.
