# Contrato de verificación

Cómo se prueba cada criterio de la spec. `npm run verify` ejecuta `scripts/verify-landing.mjs`: compila
(`next build`), arranca `next start` en un puerto libre, descarga la página y ejecuta las comprobaciones.
Sale con código distinto de 0 si alguna falla o si queda un FR sin cubrir.

## Comprobaciones

| SC | Cubre | Cómo se comprueba | Dónde corre |
|----|-------|-------------------|-------------|
| SC-001 | FR-001 | El `<h1>` es exactamente "Deja de adivinar cuánto stock te queda" y no aparece como línea en la copia de almaceo.cl | script |
| SC-002 | FR-002 | Los 3 títulos de `problems` y los 3 de `benefits` son los del contrato y en ese orden (lista fija en el script, no leída de `landing.ts`); los resultados 1, 2 y 3 contienen "stock", "mínimo" e "historial" (FR-003) | script |
| SC-003 | FR-003 | Cuenta Free completa los 3 pilares | manual |
| SC-004 | FR-004 | Todo bloque (`li`, `details`, `p`, `figure`) con un término de la lista de pago contiene "En planes pagados" | script |
| SC-005 | FR-005 | `[data-hero-note]` contiene "Gratis", "1 bodega" y "Android" | script |
| SC-006 | FR-006, FR-022 | Ninguna coincidencia con la lista prohibida (abajo) | script |
| SC-007 | FR-007 | Ninguna secuencia de 9 palabras en común con la copia de almaceo.cl, fuera de `data-section="faq"` | script |
| SC-008 | FR-008, FR-010 | `data-section` en el orden de FR-008; el encabezado contiene solo logo, "Ingresar", tema y "Pruébala gratis" | script |
| SC-009 | FR-009 | Teclado: pausa y reanuda el recorrido, indicadores, tema, enlace de salto, abrir y cerrar preguntas; con JavaScript desactivado las preguntas abren y la primera captura se ve | navegador (P-1) |
| SC-010 | FR-011, FR-012 | Los 3 `[data-cta="install"]` tienen el mismo texto y el mismo `href`, y el `href` contiene `id=cl.almaceo.app` | script |
| SC-011 | FR-013 | La ficha responde 200 sin sesión (`gl=CL`) | script + guarda |
| SC-012 | FR-014 a FR-017 | `href` exactos de WhatsApp, Ingresar, Planes y Privacidad; los 3 enlaces web responden < 400 (script); la política abierta es la de Almaceo (manual) | script + manual |
| SC-013 | FR-014 | Mensaje de prueba desde "Soy contador" llega al WhatsApp del owner | manual |
| SC-014 | FR-018, FR-020 | Sin marcas antiguas en el HTML, los metadatos, `sitemap.xml`, `robots.txt`, los enlaces y `URLS.site` | script |
| SC-015 | FR-018, FR-019 | Existen los 5 archivos de captura y no hay "Captura pendiente" (script); las imágenes y la de compartir no muestran marca antigua ni función de pago (manual) | script + manual |
| SC-016 | FR-021 | Petición con `Host` antiguo → 308 con `Location` al host nuevo y la misma ruta | script |
| SC-017 | US-1 | Sin scroll horizontal a 360, 768 y 1440 px; a 390×844 se ven H1, bajada y botón principal sin desplazar | navegador (P-1) |
| SC-018 | Principio VI | Lighthouse móvil: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 | `npx lighthouse` (con aprobación) |
| SC-019 | FR-001 | 4 de 5 dueños explican qué resuelve tras ver el hero 5 s | manual |

Chequeo extra del verificador: el `Location` de la redirección (SC-016) usa el mismo host que `URLS.site`.

`npm run verify -- --local` informa como "pendiente", sin fallar, lo que depende de terceros: SC-011, las
respuestas de red de SC-012, los archivos de captura de SC-015, las filas sin fecha de `manual-review.md` y los FR aún sin prueba. Sirve
durante el desarrollo; para fusionar a `main` solo vale `npm run verify` completo.

## Listas que usa el script

**Marcas antiguas (SC-014, sin distinguir mayúsculas)**: `storeflow`, `store flow`, `stockflow`, `stock flow`,
`almacea`.

**Prohibido (SC-006)**. Se busca en el texto visible, los `alt`, los `aria-label` y los metadatos, no en los
`<script>`: los datos internos de Next contienen secuencias como `$1` que darían falsos positivos. Las marcas
antiguas (SC-014) sí se buscan en el HTML completo:

| Qué | Patrón |
|-----|--------|
| Montos | `\$\s?\d`, `\bCLP\b`, `\bpesos\b`, `\bUSD\b`, `\d+[.,]\d{3}` junto a una moneda |
| Autoría de un movimiento | `\bqui[eé]n\b` en cualquier parte |
| Excel como carga de productos | `Excel` fuera de un bloque con "En planes pagados" |
| Tracción | número seguido de `clientes`, `negocios`, `empresas`, `usuarios`, `descargas` |
| Plazo de historial (FR-022) | `\b90\s?d[ií]as\b` fuera de las preguntas frecuentes, donde la frase de FR-022 es obligatoria; `para siempre` dentro de un bloque que mencione historial |
| Testimonios sin datos | `data-section="testimonials"` presente mientras `testimonials.items` esté vacío |

**Términos de función de pago (SC-004)**: `bodegas`, `usuarios`, `roles`, `equipo`, `panel`, `versión web`,
`Excel`, `exportar`, `lote`, `vencimiento`. La coincidencia de "bodegas" excluye "1 bodega" y "una bodega".
También "bodegas con poca luz" (pregunta sobre el lector): habla de bodegas en general, no de tener varias.

## Trazabilidad

1. Cada comprobación se declara con los FR que cubre: `check("SC-004", ["FR-004"], fn)`.
2. Cada fila de `manual-review.md` registra SC, FR cubiertos, fecha, quién revisó y evidencia (captura,
   enlace o nota).
3. Si existe `playwright.config.ts`, el script ejecuta también las pruebas de `tests/browser/`. Los `[FR-0xx]`
   de sus títulos cuentan como cubiertos solo si todas pasan. Así se cubre FR-009.
4. Al terminar, el script lee todos los `FR-0xx` de `spec.md`. Si alguno no figura en una comprobación
   automática, ni en una prueba de navegador, ni en una fila de `manual-review.md` con fecha, **falla** y lo nombra.
5. La parte automática no basta para FR-019 (SC-015) ni para FR-017 (SC-012): exigen su fila manual con fecha.
6. US-3 lleva una fila manual: que el texto de cada rubro conecte con su pilar no lo puede juzgar un script.
7. FR-013 y FR-017 se cubren con SC-011/SC-012 y con la guarda de publicación.

## Qué NO prueba este contrato

- Que los 3 pilares funcionen en Free (SC-003): depende de la cuenta real.
- Conversión: la spec declara el hueco. SC-019 mide comprensión, no instalaciones.
- Medición: la constitución prohíbe agregarla sin aprobación.
