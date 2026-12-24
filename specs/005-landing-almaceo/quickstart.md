# Quickstart: validar la landing de Almaceo

Guía para comprobar que la feature funciona de punta a punta. No contiene código de implementación; los
detalles están en los [contratos](./contracts/) y el [modelo de contenido](./data-model.md).

## Antes de empezar

- Node 22 o superior y dependencias instaladas (`npm install` ya hecho; no se agrega ninguna de producción).
- Rama `005-landing-almaceo`.
- **Aprobaciones**: enmienda 1.2.0 de la constitución, y P-1 si se quiere automatizar SC-009 y SC-017.
- **Del owner**: 5 capturas nuevas en `public/screens/` (S-5), con cuenta Free y marca Almaceo.

## 1. Verificación automática

```text
npm run verify
```

Resultado esperado:

| Mientras falte… | Falla… |
|-----------------|--------|
| Capturas nuevas | SC-015 |
| Ficha de Google Play pública | SC-011 |
| URL de privacidad publicada | SC-012 |
| Una fila en `manual-review.md` | La trazabilidad, nombrando el FR |

Con todo listo termina con código 0 y una línea "N de N comprobaciones; 0 FR sin cubrir".

## 2. Redirección de la dirección antigua (SC-016)

Con `npm run build` y `npm run start` corriendo:

```bash
# Bash
curl -s -o /dev/null -D - -H "Host: storeflow-landing-eight.vercel.app" "http://localhost:3000/?x=1"
```

```powershell
# PowerShell (curl.exe, no el alias curl)
curl.exe -s -o NUL -D - -H "Host: storeflow-landing-eight.vercel.app" "http://localhost:3000/?x=1"
```

Esperado: `308` y `Location: https://conoce.almaceo.cl/?x=1`. Lo mismo con un `Host` nuevo devuelve 200.

## 3. Guarda de publicación (SC-011)

```bash
# Bash
VERCEL_ENV=production node scripts/gate-publish.mjs
```

```powershell
# PowerShell
$env:VERCEL_ENV = "production"; node scripts/gate-publish.mjs; Remove-Item Env:VERCEL_ENV
```

Mientras la ficha de Google Play, la política de privacidad o la dirección nueva no respondan, sale con código 1 y dice cuál
falla. Con `VERCEL_ENV=preview` sale con 0 sin consultar nada.

## 4. Revisión visual (US-1, US-3, US-4)

Abrir la vista previa de Vercel de la rama en un celular real o a 390×844:

1. Sin desplazarte se ven el H1 "Deja de adivinar cuánto stock te queda", la bajada y "Pruébala gratis".
2. Debajo del botón se lee "Gratis para siempre con 1 bodega · App para Android".
3. El recorrido de capturas rota solo, se pausa con el botón y no muestra "StoreFlow".
4. Aparecen en orden: credibilidad, 3 dolores, 3 resultados, 3 pasos, 4 rubros, contadores, preguntas, cierre.
5. No hay sección de testimonios ni hueco donde estaría.
6. Alternar claro/oscuro funciona y el wordmark dice ALMACEO en ambos.

## 5. Revisión manual (se registra en `manual-review.md`)

| SC | Cómo |
|----|------|
| SC-003 | Con una cuenta Free, crear un producto, anotar una entrada y una salida, poner un mínimo y ver la alerta, y abrir el historial |
| SC-013 | Tocar "Soy contador" y enviar el mensaje; debe llegar al WhatsApp del owner |
| SC-015 | Revisar las 5 capturas y la imagen para compartir (`/opengraph-image`): sin marca antigua ni función de pago |
| SC-012 | Abrir la política de privacidad desde el pie: es la de Almaceo (FR-017) |
| US-3 | Leer las 4 tarjetas de rubros: cada una une una situación del rubro con su pilar |
| SC-019 | Mostrar solo el hero 5 segundos a 5 dueños de negocio y anotar quién lo explica bien (meta: 4 de 5) |

## 6. Lighthouse (SC-018)

Con aprobación previa para ejecutar `npx`, sobre la vista previa o `next start`, en modo móvil:
Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.

## 7. Antes de fusionar a `main`

Cumplir las 6 condiciones de [destinations-and-gates.md](./contracts/destinations-and-gates.md). Si la guarda
falla en producción, el build falla y el sitio anterior queda en pie: es lo esperado, no un incidente.
