# Plan — 009 mejoras visuales

Confirmado por el owner (2026-12-30): Fundador va justo después del mes gratis.

1. **Marca en la bajada** (`Hero.tsx`): pintar "Alma" y "ceo" con los colores del logo, sin cambiar el texto.
2. **Haz la prueba** (`TryIt.tsx`, `TrySteps.tsx`, `globals.css`): 3 tarjetas con una caja, "12?" y "9". Un componente mínimo de cliente avisa cuando la sección se ve y las anima en orden; con mouse reaccionan otra vez. Solo CSS para el movimiento, quieto con movimiento reducido. Sin dependencias.
3. **Dolores** (`Problems.tsx`): el ícono de arriba pasa a ser igual al de abajo, así reacciona toda la tarjeta.
4. **Rubros** (`landing.ts`): sale "Comida al paso".
5. **Fundador** (`Founder.tsx`, `page.tsx`): bloque oscuro de marca con borde naranja, después del mes; botón secundario.
6. **Pruebas** (`tests/browser/landing.spec.ts`): las de los criterios de la spec.

Constitución: sin violaciones. Textos en `landing.ts`; `"use client"` solo donde hay interacción.

## Segunda ronda

- `InView.tsx`: un solo componente de cliente que marca `data-seen` al verse; reemplaza a `TrySteps.tsx`.
- Escenas de bodega en `AttributeArt.tsx`, solo CSS y SVG, sin imágenes.
- Movimiento en `globals.css`; íconos nuevos en `Icon.tsx`; textos sin cambios.
