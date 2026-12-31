# Contrato de la página

Lo que leen el verificador y las pruebas. Los textos están en [spec.md](../spec.md#contrato-de-mensaje).

## Secciones, en orden (`data-section`)

`header`, `hero`, `try`, `problems`, `attributes`, `how`, `month`, `usecases`, `founder`, `testimonials` (solo si hay reales), `faq`, `final`, `footer`

Con Fundador apagado, `founder` no existe.

## Botones y enlaces

| Elemento | Dónde | Marca | Destino |
|---|---|---|---|
| "Prueba un mes gratis" | `header`, `hero`, `month`, `final` | `data-cta="install"` (exactamente 4) | `https://play.google.com/store/apps/details?id=cl.almaceo.app` |
| "Quiero ser Fundador" | `founder` | `data-cta="founder"`, estilo secundario | `https://almaceo.cl/planes` |
| "Ingresar" | `header`, `hero`, `footer` | | `https://almaceo.cl` |
| "Ver cómo funciona" | `hero` | | `#como-funciona` |
| "Contacto" | `footer` | | WhatsApp |

## Estructura que se comprueba

| Sección | Forma |
|---|---|
| `try` | `ol` con 3 `li`; sin `input`, `button` ni enlaces |
| `problems` | 3 `li` con `data-pillar`, `data-pain` y `data-result` (como hoy) |
| `attributes` | 4 `li`, cada uno con `h3` y `p` |
| `month` | 3 `li` |
| `usecases` | 10 `li` con `h3`; `p[data-situation]` en los 10 o en ninguno |
| `founder` | 3 `li` y la condición en `p` |
| `faq` | 7 `details` |

## Publicación

| Qué | Cómo |
|---|---|
| Vista previa | subir la rama de la spec |
| Producción | subir a `main`; la guarda exige que Google Play, la privacidad y `conoce.almaceo.cl` respondan |
| Dirección antigua | `storeflow-landing-eight.vercel.app` sigue respondiendo 308 hacia la nueva; `next.config.ts` no cambia |
