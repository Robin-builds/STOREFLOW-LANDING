# Implementation Plan: Landing de Almaceo enfocada en propuesta de valor

**Branch**: `005-landing-almaceo` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/005-landing-almaceo/spec.md`

## Summary

Se reescribe el contenido de `src/content/landing.ts` con la propuesta de valor de la spec (3 dolores, 3
resultados, contrato de mensaje) y se reajustan los componentes mínimos para que sigan ese contenido. El
layout, el recorrido de capturas, el tema claro/oscuro y los estados de la spec 004 **no cambian**. El
trabajo nuevo de verdad es de tres tipos:

1. **Marca y destinos**: Almaceo en textos, logo, metadatos, imagen para compartir y clave de tema; destinos
   reales (Google Play, WhatsApp, panel, planes, privacidad).
2. **Dos cerrojos de publicación**: una guarda que hace fallar el build de producción si la ficha de Google
   Play o la política de privacidad no responden (FR-013, FR-017), y una redirección permanente por dominio
   desde la dirección antigua (FR-021).
3. **Un verificador sin dependencias** (`scripts/verify-landing.mjs`) que prueba los SC automáticos contra
   la página ya compilada y falla si un FR queda sin prueba o sin revisión manual registrada.

Los pilares, los textos del contrato y el copy complementario (que el contrato no define) están en
[contracts/landing-content.md](./contracts/landing-content.md).

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 19.3, CSS. Node 22.19 para los scripts.

**Primary Dependencies**: Next.js 16.4.5 (App Router), Tailwind CSS 4. **Sin dependencias de producción nuevas.**
Una dependencia de desarrollo propuesta (Playwright) queda **pendiente de aprobación** (ver Complexity Tracking).

**Storage**: N/A (página estática)

**Testing**: `scripts/verify-landing.mjs` (Node, sin dependencias) contra `next start`; pruebas de navegador
para SC-009, SC-017 y SC-018 (ver [contracts/verification.md](./contracts/verification.md)); revisión manual
registrada en `manual-review.md` para SC-003, SC-013, SC-015 y SC-019.

**Target Platform**: navegadores modernos, 360 a 1440 px; despliegue en Vercel

**Project Type**: landing estática (web)

**Performance Goals**: Lighthouse móvil Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 (SC-018). Sin JS nuevo
en el cliente.

**Constraints**: veracidad (Principio I); una sola conversión; copy y URLs en `landing.ts`; sin scroll
horizontal a 360, 768 y 1440 px; hero completo a 390×844.

**Scale/Scope**: 1 archivo de contenido reescrito, 8 componentes con cambios menores, 3 archivos de
configuración, 2 scripts nuevos, 5 capturas nuevas (las toma el owner, S-5).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Se evalúa contra la constitución **v1.1.0** vigente. La enmienda 1.2.0 de la spec es la primera tarea.

| Principio | Evaluación | Estado |
|-----------|------------|--------|
| I. Veracidad | Cada función citada existe en Free o lleva "En planes pagados" en su bloque (FR-003/004). Se retiran "quién lo movió", lotes/vencimientos, panel web y varias bodegas como beneficios. La ficha de Google Play de `cl.almaceo.app` hoy responde 404: la guarda de publicación lo bloquea (R2). | ✅ con guarda |
| II. Una conversión | "Pruébala gratis" en encabezado, hero y cierre con un solo destino. "Soy contador" y "Planes" quedan subordinados; "Ingresar" sigue utilitario. | ✅ |
| III. Contenido separado | Todo el copy y las URLs viven en `landing.ts`. **Excepción**: `next.config.ts` necesita el host antiguo para la redirección (R1). Se declara abajo. | ⚠️ justificada |
| IV. Simplicidad | Sin dependencias de producción, sin backend, sin componentes nuevos. Dos scripts de apoyo. Playwright como devDependency **requiere aprobación** (P-1). | ⚠️ pendiente P-1 |
| V. Mobile-first y accesible | No cambia el layout. Contraste AA del wordmark nuevo en ambos temas se mide en implementación (R7). Foco y teclado intactos. | ✅ |
| VI. Performance | Mismas imágenes con `next/image`, misma fuente. El único `"use client"` sigue siendo el recorrido. | ✅ |
| VII. Español de Chile | Todo el copy complementario se redacta en tuteo, sin jerga ("stock" ya es de uso corriente en el rubro y está en el contrato). | ✅ |
| Restricción técnica: APIs verificadas | `redirects` con `has: host` y `permanent: true` (308) verificado en `node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/redirects.md`. | ✅ |
| Restricción técnica: capturas reales | Las 5 capturas nuevas las toma el owner con una cuenta Free (S-5). El verificador falla si falta alguna. | ✅ con guarda |

**Post-diseño**: sin cambios respecto de la evaluación previa. No hay violaciones sin justificar; hay **dos
aprobaciones del owner pendientes** (enmienda 1.2.0 y P-1).

## Project Structure

### Documentation (this feature)

```text
specs/005-landing-almaceo/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── manual-review.md                       # registro de revisiones manuales (lo crea la implementación)
├── contracts/
│   ├── landing-content.md                 # copy, pilares, atributos de verificación
│   ├── destinations-and-gates.md          # URLs, redirección y guarda de publicación
│   ├── verification.md                    # SC → comprobación, trazabilidad
│   └── almaceo-inicio-snapshot.txt        # texto del Inicio de almaceo.cl (2026-12-23)
├── checklists/requirements.md
└── tasks.md                               # /speckit-tasks
```

### Source Code (repository root)

```text
.specify/memory/constitution.md            # enmienda 1.2.0 (primera tarea, requiere aprobación)
next.config.ts                             # + redirects(): dominio antiguo → nuevo, permanent
package.json                               # build = guarda + next build; script verify
scripts/                                   # NUEVO (sin dependencias)
├── gate-publish.mjs                       # falla en producción si Play o privacidad no responden
└── verify-landing.mjs                     # SC automáticos + verificador de trazabilidad

public/
├── brand/storeflow-icon.svg → almaceo-icon.svg   # renombrar; aria-label "Almaceo"
└── screens/                               # 5 capturas nuevas (owner); se elimina bodega.png

src/
├── app/
│   ├── layout.tsx                         # siteName y metadatos (vienen de landing.ts)
│   ├── opengraph-image.tsx                # sin cambios de código si el wordmark viene de landing.ts
│   └── globals.css                        # + token --wordmark-ceo (claro y oscuro)
├── content/landing.ts                     # REESCRITO (contrato de mensaje + URLs)
└── components/
    ├── ui/Logo.tsx                        # wordmark ALMA + CEO con --wordmark-ceo
    ├── ui/theme.ts                        # clave "almaceo-theme" (la antigua saldría en el HTML)
    ├── ui/BrandIcon.tsx                   # solo comentario de marca
    └── sections/
        ├── Hero.tsx                       # nota y línea de ingreso desde landing.ts
        ├── Problems.tsx                   # 3 dolores + data-pillar
        ├── Benefits.tsx                   # 3 resultados + data-pillar
        ├── HowItWorks.tsx                 # sin cambios de estructura
        ├── UseCases.tsx                   # 4 rubros + data-pillar
        ├── Accountants.tsx                # texto desde landing.ts
        ├── Faq.tsx                        # + enlace opcional por respuesta (FR-016)
        └── Footer.tsx                     # enlaces desde URLS; sin byline de otra marca
```

**Structure Decision**: se conserva la estructura de la spec 004. Las secciones `Problems` y `Benefits`
siguen existiendo con esos nombres de archivo aunque ahora representan "dolores" y "resultados"; renombrar
archivos es ruido sin valor para el usuario (Principio IV). El orden de `page.tsx` ya cumple FR-008 y no se
toca.

## Complexity Tracking

| Desviación | Por qué es necesaria | Alternativa más simple descartada porque |
|------------|----------------------|------------------------------------------|
| Host antiguo en `next.config.ts` (Principio III) | No es un destino sino la condición de la redirección. En `landing.ts` llegaría al JS del cliente, porque el recorrido importa ese archivo. El host nuevo se importa de `URLS.site` si el build lo admite; si no, va literal y SC-016 lo compara. | Guardarlo en `URLS`: publica la marca antigua en el JS del sitio. |
| `scripts/gate-publish.mjs` y `scripts/verify-landing.mjs` (Principio IV: no agregar capas que ningún requisito pida) | FR-013 dice MUST NOT publicar y la spec exige un verificador de trazabilidad. Ambos son requisitos explícitos. | Solo revisión manual: no impide un merge accidental a `main`, que despliega a producción sin pedir permiso. |
| **P-1 (pendiente de aprobación)**: `@playwright/test` como devDependency, solo para SC-009 y SC-017 | Teclado en el recorrido y las preguntas, y ausencia de scroll horizontal a 3 anchos, solo se prueban en un navegador real. No entra al bundle. | Verificarlo a mano con las herramientas de navegador de la sesión: sirve una vez, no es repetible ni falla solo. Lighthouse (SC-018) se corre con `npx` sin instalarlo, también con aprobación previa. |

## Decisiones del plan que el owner debe confirmar

Salieron del diseño, no estaban en la spec. Se pueden cambiar antes de `/speckit-tasks`.

1. **Línea de ingreso del hero**: se conserva pero se reescribe como "¿Ya tienes cuenta? Ingresar" para no
   nombrar la "versión web" (panel web es función de pago y exigiría "En planes pagados" en ese bloque).
2. **Byline de chileapps.cl**: se retira del pie y de la franja de credibilidad; el contrato solo dice
   "Hecho en Chile". El enlace a `chileapps.cl` desaparece de `URLS`.
3. **Pilar de cada rubro**: Minimarket → 2 (reponer), Ferretería → 1 (cuánto tienes), Distribuidora → 3
   (qué pasó), Bodega → 1 (anotar sin señal).
4. **Clave de tema**: pasa de `storeflow-theme` a `almaceo-theme`. Quien eligió un tema a mano vuelve al del
   sistema una vez. La alternativa (leer ambas claves) dejaría la marca antigua en el HTML y rompería SC-014.
5. **Interpretación de FR-007**: "frase de más de 8 palabras idéntica" = cualquier secuencia de 9 o más
   palabras consecutivas (sin tildes ni mayúsculas) presente en la copia del Inicio de almaceo.cl.
