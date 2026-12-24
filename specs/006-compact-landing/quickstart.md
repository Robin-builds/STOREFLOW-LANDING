# Quickstart: validar la landing comprimida

## Automático

```text
npm run verify -- --local
```

Esperado: 0 fallas. Quedan pendientes solo la ficha de Google Play y las revisiones manuales.

## A la vista

Con `npm run build` y `npm run start`, abrir http://localhost:3000 en el celular y en el computador:

1. La primera línea dice "Adiós al cuaderno y a la planilla".
2. Cada problema aparece junto a su solución.
3. Se llega al pie en 7 pantallas o menos.
4. No hay botón de tema arriba ni abajo.
5. Al cambiar el dispositivo a modo oscuro, la página cambia sola.

## Manual (SC-012)

El owner recorre la página en su celular y confirma que ya no la siente extensa y que no falta nada importante. Se registra en `manual-review.md`.
