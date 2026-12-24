# Registro de revisión manual

Lo lee `npm run verify`: una fila cuenta solo si tiene fecha (AAAA-MM-DD). La completa quien hizo la revisión.
Cómo hacer cada una: [quickstart.md](./quickstart.md), sección 5.

| SC | FR | Fecha | Quién revisó | Evidencia |
|----|----|-------|--------------|-----------|
| SC-003 (los 3 pilares funcionan en Free) | FR-003 | 2026-12-23 | Claude (agente) | App 1.1.1 en emulador, base de pruebas: stock calculado, mínimo con alerta e historial con motivo y fecha. La cuenta estaba en período de prueba; según `planes_catalogo`, Free no limita estas funciones salvo 90 días de historial |
| SC-012 (la política enlazada es la de Almaceo) | FR-017 | 2026-12-23 | Claude (agente) | https://robin-builds.github.io/almaceo-legal/ abre "Política de Privacidad — Almaceo", del 9 de diciembre de 2026 |
| US-3 (cada rubro conecta con su pilar) | | 2026-12-23 | Claude (agente) | Los 4 textos comparados con su pilar: reponer (2), cuánto tienes (1), qué salió y por qué (3), anotar sin señal (1) |
| SC-013 (el mensaje de "Contacto" llega) | FR-014 | 2026-12-23 | Owner | Probó "Pruébala gratis" en el sitio publicado y el mensaje llegó a su WhatsApp. "Contacto" usa el mismo número |
| SC-015 (capturas e imagen para compartir) | FR-018, FR-019 | 2026-12-23 | Claude (agente) | 4 capturas de la app 1.1.1 con datos de ejemplo. `escanear.png` es la captura real anterior: esa pantalla no cambia desde 2026-08-09. Sin marca antigua ni funciones pagadas; imagen para compartir revisada |
| SC-018 (Lighthouse móvil: puntajes y comando) | | 2026-12-23 | Claude (agente) | Rendimiento 97, accesibilidad 100, SEO 100. `npx lighthouse http://localhost:3177 --only-categories=performance,accessibility,seo` (móvil, build local) |
| SC-019 (4 de 5 dueños lo explican) | FR-001 | | | |
