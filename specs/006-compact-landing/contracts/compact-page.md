# Contrato: página comprimida

Lo que no aparece aquí queda igual que en el [contrato de la spec 005](../../005-landing-almaceo/contracts/landing-content.md).

## 1. Orden (`data-section`)

`header`, `hero`, `credibility`, `problems`, `how`, `usecases`, `accountants`, (`testimonials`), `faq`, `final`, `footer`. Desaparece `benefits`.

## 2. Textos que cambian

| Lugar | Nuevo texto |
|---|---|
| Etiqueta del hero | Adiós al cuaderno y a la planilla |
| Bajo "¿Cuánto te cuesta no saber?" | Con Almaceo lo sabes |
| Paso 1, Crea tu cuenta | Descarga la app y ponle nombre a tu negocio. |
| Paso 2, Carga tus productos con la cámara | Apunta al código de barras o QR. |
| Paso 3, Anota lo que entra y lo que sale | El stock se ajusta solo. |
| Título de rubros | Así se usa en tu rubro |

Se quitan: las descripciones de credibilidad, las introducciones de dolores, resultados, pasos y rubros, el párrafo de contadores y la bajada del cierre.

## 3. Pares

| # | Dolor | Resultado |
|---|---|---|
| 1 | «¿Queda?» Y hay que ir a la bodega a mirar. | Cuánto tienes. Cada entrada suma y cada salida resta. El stock se calcula solo. |
| 2 | Se acabó y no sabías. Te enteras cuando el cliente ya se fue. | Qué reponer. Pones un mínimo por producto y ves cuáles quedaron por debajo. |
| 3 | Falta mercadería. Nadie recuerda cuándo salió ni por qué. | Qué pasó. Cada salida queda en el historial con su fecha y su motivo. |

Cada tarjeta lleva `data-pillar="n"`, con `data-pain` y `data-result` en sus dos partes.

## 4. Presentación

| Sección | Celular | Computador |
|---|---|---|
| Credibilidad | 2 columnas | 4 columnas |
| Pares | 1 columna | 3 columnas desde 1024 px |
| Pasos | Número a la izquierda | 3 columnas centradas |
| Rubros | Ícono a la izquierda, 1 columna | 4 columnas |
| Pie | Enlaces en una línea | Enlaces en una línea |

## 5. Tema

- `<html>` no lleva `data-theme` y no hay script de tema.
- Dispositivo en claro: fondo claro. En oscuro: fondo oscuro. Con o sin JavaScript.
- `localStorage["almaceo-theme"]` no cambia nada.

## 6. Comprobaciones

| SC | Dónde | Cómo |
|---|---|---|
| SC-001 | navegador | Alto del documento ÷ alto de la ventana ≤ 7,0 en 360×800, 390×844, 768×1024, 1366×768 y 1440×900 |
| SC-002 | navegador | Palabras del texto visible de `<main>` ≤ 420 |
| SC-003, SC-004, SC-007 | script | Conteos y textos contra listas fijas |
| SC-005 | navegador | Fuera de `details` y `[data-carousel]`, ningún elemento con texto está oculto, salvo los avisos para lector de pantalla; ninguno se desplaza de lado |
| SC-006 | navegador | Letra ≥ 14 px; alto ≥ 44 px en `button`, `summary` y enlaces con forma de botón, a 390 y 1366 px |
| SC-008 | script | 0 botones "Modo oscuro"; encabezado con 3 controles |
| SC-009 | navegador | Color de fondo en claro y oscuro: con JS, sin JS y con elección guardada |
| SC-010 | script | Verificación de la spec 005 con los ajustes de FR-012 |
| SC-011 | Lighthouse | Se ejecuta aparte |
| SC-012 | manual | `manual-review.md` |
