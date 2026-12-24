# Contrato de contenido: landing de Almaceo

Qué debe contener `src/content/landing.ts` y cómo lo marcan los componentes para que se pueda verificar.
Todo texto con **[contrato]** viene literal de la spec. Todo texto con **[propuesto]** lo redacté yo porque
el contrato no lo define: el owner lo aprueba junto con el contrato (la spec lo pide antes de planificar).

## 1. Textos

### Meta, marca y accesibilidad

| Campo | Texto | Origen |
|-------|-------|--------|
| `meta.title` | Almaceo · Deja de adivinar cuánto stock te queda | propuesto |
| `meta.description` | Anota lo que entra y lo que sale desde tu celular, con o sin señal. Almaceo lleva la cuenta y te muestra qué está por acabarse. Pruébala gratis en Android. | propuesto |
| `meta.ogImageAlt` | Almaceo: deja de adivinar cuánto stock te queda | propuesto |
| `brand.wordmark` | `first: "ALMA"`, `second: "CEO"`, `accessibleName: "Almaceo"` | S-2 |
| `a11y.home` | Almaceo, ir al inicio | propuesto |

### Hero

| Campo | Texto | Origen |
|-------|-------|--------|
| `hero.eyebrow` | Inventario para negocios con bodega | contrato |
| `hero.title` (H1) | Deja de adivinar cuánto stock te queda | contrato |
| `hero.subtitle` | Anota lo que entra y lo que sale desde tu celular, con o sin señal. Almaceo lleva la cuenta y te muestra qué está por acabarse. | contrato |
| `hero.primary` | Pruébala gratis → `URLS.googlePlay` | contrato |
| `hero.secondary` | Ver cómo funciona → `#como-funciona` | contrato |
| `hero.note` | Gratis para siempre con 1 bodega · App para Android | contrato |
| `hero.loginLine` | "¿Ya tienes cuenta?" + enlace "Ingresar" → `URLS.dashboard` | propuesto (decisión 1 del plan) |

Leyendas del recorrido (≤ 32 caracteres, sin número) [propuesto]:

| # | Archivo | Leyenda |
|---|---------|---------|
| 1 | `inicio.png` | Ve cuánto tienes de un vistazo |
| 2 | `escanear.png` | Escanea tus productos |
| 3 | `movimiento.png` | Anota lo que entra y lo que sale |
| 4 | `alerta-stock.png` | Revisa qué está por acabarse |
| 5 | `historial.png` | Mira qué pasó con cada producto |

Los `alt` de las capturas se escriben **mirando cada imagen nueva** y describen solo lo que se ve. Regla: no
puede decir quién hizo un movimiento ni nombrar nada que no se vea en la captura.
`carousel.regionLabel` pasa a "Recorrido por las pantallas de Almaceo".

### Credibilidad (franja bajo el hero)

`credibility.title` (solo lector de pantalla): "Lo que puedes esperar de Almaceo" [propuesto].

| Ícono | Título [contrato] | Descripción [propuesto] |
|-------|-------------------|-------------------------|
| `offline` | Con o sin señal | Anota en la bodega aunque no llegue internet. |
| `scan` | La cámara es tu lector de códigos | Escanea códigos de barras y QR con el celular. |
| `history` | El historial no se borra | Cada movimiento queda anotado con su fecha y nadie puede editarlo. |
| `flag` | Hecho en Chile | Pensado para pymes chilenas. |

La descripción del historial **no** menciona plazo (FR-022).

### Dolores y resultados (tres pilares)

`problems.title` = "¿Cuánto te cuesta no saber?" [contrato]. `problems.intro` = "Pasa cuando el stock se lleva
de memoria, en un cuaderno o en una planilla." [propuesto: el original coincidía con almaceo.cl].

| Pilar | Ícono | Título [contrato] | Descripción [contrato] |
|-------|-------|-------------------|------------------------|
| 1 | `warehouse` | «¿Queda?» | Y hay que ir a la bodega a mirar. |
| 2 | `alert` | Se acabó y no sabías. | Te enteras cuando el cliente ya se fue. |
| 3 | `trend-down` | Falta mercadería. | Nadie recuerda cuándo salió ni por qué. |

`benefits.title` = "Con Almaceo lo sabes" [contrato]. `benefits.intro` = "Tres respuestas en tu celular, cuando
las necesitas." [propuesto].

| Pilar | Ícono | Título [contrato] | Descripción [contrato] | Función en Free |
|-------|-------|-------------------|------------------------|-----------------|
| 1 | `warehouse` | Cuánto tienes. | Cada entrada suma y cada salida resta. El stock se calcula solo. | Stock calculado |
| 2 | `alert` | Qué reponer. | Pones un mínimo por producto y ves cuáles quedaron por debajo. | Stock mínimo y alerta |
| 3 | `history` | Qué pasó. | Cada salida queda en el historial con su fecha y su motivo. | Historial |

### Cómo funciona

`howItWorks.title` = "Cómo funciona" y `id` = `como-funciona`. `intro` = "Tres pasos y estás anotando." [propuesto].

| Paso | Ícono | Título [contrato] | Descripción [propuesto] |
|------|-------|-------------------|-------------------------|
| 1 | `users` | Crea tu cuenta | Descarga la app y regístrate. Tu primera bodega queda lista al crear la cuenta. *(S-4: confirmar en la versión vigente antes de publicar)* |
| 2 | `scan` | Carga tus productos con la cámara | Apunta al código de barras o QR de cada producto y agrégalo. La linterna ayuda si hay poca luz. |
| 3 | `history` | Anota lo que entra y lo que sale | Cuando llega o sale mercadería, la anotas en segundos y el stock se ajusta. |

### Rubros

`useCases.title` = "Hecho para negocios con bodega"; `intro` = "Si mueves mercadería física, Almaceo te sirve." [propuesto].

| Pilar | Ícono | Título | Descripción [contrato] |
|-------|-------|--------|------------------------|
| 2 | `store` | Minimarket | Revisa qué reponer antes de hacer el pedido. |
| 1 | `tool` | Ferretería | Escanea el código en vez de buscar entre nombres parecidos. |
| 3 | `truck` | Distribuidora | Cada despacho queda anotado con su fecha y su motivo. |
| 1 | `warehouse` | Bodega | Registra al fondo de la bodega, aunque no llegue la señal. |

### Contadores

| Campo | Texto | Origen |
|-------|-------|--------|
| `eyebrow` | Para contadores | propuesto |
| `title` | Tus clientes pueden llegar a fin de mes con el inventario anotado | contrato |
| `body` | Cuando el inventario vive en un cuaderno, cerrar el mes es adivinar. Con Almaceo cada movimiento queda anotado y el stock sale de los movimientos, no de la memoria. | propuesto |
| `reasons` | Entradas y salidas anotadas con su fecha, sin poder editarlas. · Stock calculado a partir de los movimientos, no anotado a mano. · Funciona en el celular Android que ya tienen, con o sin internet. | propuesto |
| `cta` | Soy contador → `URLS.whatsappContador` | contrato |
| `ctaNote` | Te respondemos por WhatsApp. | propuesto (ya existía) |

Mensaje de WhatsApp para contadores: "Hola, soy contador y quiero saber más de Almaceo". General: "Hola, quiero
saber más de Almaceo". Ambos nombran Almaceo (US-4).

### Testimonios

`testimonials.items = []`. Sin datos reales la sección no se renderiza ni deja espacio.

### Preguntas frecuentes [propuesto]

FR-007 no aplica a esta sección. Cada respuesta que mencione una función de pago lleva "En planes pagados".

| Pregunta | Respuesta |
|----------|-----------|
| ¿Funciona sin internet? | Sí. Puedes anotar entradas y salidas sin conexión. Todo queda guardado en el celular y se respalda solo cuando vuelve internet. |
| ¿Cuánto cuesta? | Puedes empezar gratis, con 1 bodega. En el plan gratis ves los últimos 90 días del historial. También hay planes pagados para negocios con más necesidades. **Enlace**: "Ver planes" → `URLS.plans`. Sin montos. |
| ¿Sirve en iPhone? | Hoy no. Almaceo está disponible solo para celulares Android, en Google Play. |
| ¿Puedo tener varias bodegas y usuarios? | El plan gratis incluye 1 bodega y hasta dos usuarios. Más bodegas, más usuarios, panel web y exportar a Excel: En planes pagados. |
| ¿Dónde quedan mis datos? | Se guardan en tu celular y, cuando hay conexión, se respaldan en servidores seguros. Los datos de tu empresa están separados de los de cualquier otra. |
| ¿Emite boletas o facturas? | No. Almaceo es para controlar tu inventario y hoy no emite boletas ni facturas. |
| ¿Necesito un lector de códigos de barras? | No. Usas la cámara del celular, que lee códigos de barras y QR. Incluye linterna para bodegas con poca luz. |

### Cierre y pie

| Campo | Texto | Origen |
|-------|-------|--------|
| `finalCta.title` | Parte hoy con tu primer producto | contrato |
| `finalCta.subtitle` | Instala Almaceo en tu celular Android y anota tu primer movimiento hoy. | propuesto |
| `finalCta.cta` | Pruébala gratis → `URLS.googlePlay` | contrato |
| `finalCta.note` | Gratis para siempre con 1 bodega · Disponible en Google Play | propuesto |
| `footer.tagline` | Control de inventario para pymes chilenas. | propuesto (ya existía) |
| `footer.byline` | Almaceo · Hecho en Chile (texto, sin enlace) | propuesto (decisión 2 del plan) |
| `footer.loginLabel` | Ingresar | propuesto |
| `footer.contactLabel` / `privacyLabel` | Contacto / Política de privacidad | sin cambio |

## 2. Atributos de verificación en el HTML

No cambian la apariencia. Permiten que el verificador no dependa de la forma del marcado.

| Atributo | Dónde | Lo usa |
|----------|-------|--------|
| `data-section="header \| hero \| credibility \| problems \| benefits \| how \| usecases \| accountants \| testimonials \| faq \| final \| footer"` | Elemento raíz de cada sección, en el orden de FR-008 | SC-008 |
| `data-pillar="1 \| 2 \| 3"` | Cada tarjeta de `problems`, `benefits` y `useCases` | SC-002 |
| `data-cta="install"` | Los 3 botones "Pruébala gratis" | SC-010 |
| `data-hero-note` | El párrafo de la nota del hero | SC-005 |
| `data-cta="accountant"` | El botón "Soy contador" | SC-012 |

`data-section="testimonials"` solo existe si hay testimonios reales.

## 3. Reglas que el copy no puede romper

- Ninguna frase de 9 o más palabras seguidas idéntica a la copia del Inicio de almaceo.cl, fuera de las
  preguntas frecuentes (FR-007).
- Sin montos, sin "quién" ni "quien" como pronombre de autoría, sin cifras de tracción, sin plazo de
  historial fuera de las preguntas frecuentes (FR-006, FR-022).
- Español de Chile, tuteo, sin jerga técnica (Principio VII).
