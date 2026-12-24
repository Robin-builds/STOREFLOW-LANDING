# Contrato de destinos y cerrojos de publicación

## Destinos

Todos viven en `URLS` dentro de `src/content/landing.ts` (Principio II). Estado medido el 2026-12-23.

| Enlace | Dónde aparece | Destino | Se abre en | Estado hoy |
|--------|---------------|---------|------------|------------|
| Pruébala gratis | Encabezado, hero, cierre | `https://play.google.com/store/apps/details?id=cl.almaceo.app` | pestaña nueva | **404: bloquea** |
| Ver cómo funciona | Hero | `#como-funciona` | misma página | ok |
| Ingresar | Encabezado, línea del hero, pie | `https://almaceo.cl/dashboard` | pestaña nueva | 200 (vía `/dashboard/login`) |
| Soy contador | Bloque de contadores | `https://wa.me/56957596588?text=…` (Almaceo en el mensaje) | pestaña nueva | por probar (SC-013) |
| Contacto | Pie | `https://wa.me/56957596588?text=…` | pestaña nueva | por probar |
| Ver planes | Pregunta de costo | `https://almaceo.cl/planes` | pestaña nueva | 200 |
| Política de privacidad | Pie | `https://robin-builds.github.io/almaceo-legal/` | pestaña nueva | 200 |

Notas:

- El número sale de S-3. Se guarda sin "+" ni espacios: `56957596588`.
- Solo los enlaces externos llevan `target="_blank"` con `rel="noopener noreferrer"` y el aviso para lector de
  pantalla "(se abre en una pestaña nueva)", como hoy.
- Se eliminan de `URLS`: `chileapps`, `webAppLogin`, `site` antiguo.

## Dirección pública y redirección (FR-020, FR-021)

| Dirección | Valor | Dónde se define |
|-----------|-------|-----------------|
| Nueva (A-3) | `https://conoce.almaceo.cl` | `URLS.site` en `landing.ts` |
| Antigua | `storeflow-landing-eight.vercel.app` | Solo `next.config.ts` (`landing.ts` llega al JS del cliente y no debe llevar la marca antigua) |

Comportamiento exigido:

```text
GET /<cualquier ruta>?<query>        Host: storeflow-landing-eight.vercel.app
→ 308 Permanent Redirect
  Location: https://conoce.almaceo.cl/<misma ruta>?<misma query>

GET /                                Host: conoce.almaceo.cl
→ 200 (sin redirección; no hay bucle)
```

Dependen del owner, fuera del repo: crear `conoce.almaceo.cl` (CNAME), agregarlo al proyecto de Vercel y
dejar el dominio antiguo asignado al mismo proyecto. `metadataBase`, `canonical`, `sitemap.xml` y `robots.txt`
usan `URLS.site`.

## Guarda de publicación (FR-013, FR-017)

`scripts/gate-publish.mjs`, enlazado en `"build"` de `package.json`.

| Entorno (`VERCEL_ENV`) | Comportamiento |
|------------------------|----------------|
| `production` | Pide la ficha de Google Play (con `hl=es_CL&gl=CL`), la URL de privacidad y `URLS.site`. Si alguna no responde 200 sin sesión, **sale con código 1 y el build falla**. El mensaje dice cuál falló. |
| `preview`, desarrollo, otro | No consulta nada; sale con 0. |

- La producción anterior queda en pie cuando el build falla.
- No hay variable para saltársela: FR-013 es MUST NOT. Si Google Play diera 404 al servidor de build con la ficha ya pública, se corrige la consulta de la guarda en un commit revisable.

## Condiciones para fusionar a `main`

1. Enmienda 1.2.0 aprobada y aplicada.
2. Ficha de Google Play de `cl.almaceo.app` pública (SC-011).
3. URL pública de privacidad respondiendo 200 (A-4, cumplida).
4. Dominio nuevo respondiendo 200 (A-3). Hoy `conoce.almaceo.cl` está en el proyecto `storeflow-official-site` y
   redirige (307, temporal) a almaceo.cl. Al publicar se quita de ahí y se agrega al proyecto `storeflow-landing`. El DNS se prepara antes, pero el dominio se asigna al proyecto de
   Vercel **justo antes de fusionar**: mientras tanto mostraría la landing antigua. Si no respondiera al
   fusionar, el 308 (que los navegadores guardan) llevaría a un sitio caído; por eso lo revisa la guarda.
5. 5 capturas nuevas en `public/screens/` (S-5, SC-015).
6. `npm run verify` sin fallos y `manual-review.md` completo.
