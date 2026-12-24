# Registro de revisión manual

Lo lee `npm run verify`: una fila cuenta solo si tiene fecha (AAAA-MM-DD).

| SC | FR | Fecha | Quién revisó | Evidencia |
|----|----|-------|--------------|-----------|
| SC-002 (los rubros usan funciones del plan gratis) | FR-003 | 2026-12-23 | Claude (agente) | El catálogo de planes de producción solo limita bodegas, usuarios, exportar, lotes, varias empresas y días de historial. Ningún rubro promete algo de esa lista |
| SC-010 (el owner revisa rubros y panel web) | | 2026-12-23 | Owner | Revisó la página local: "mucho mejor" |
| SC-011 (Lighthouse móvil: puntajes y comando) | | 2026-12-23 | Claude (agente) | Rendimiento 97, accesibilidad 100, SEO 100. `npx lighthouse http://localhost:3000 --only-categories=performance,accessibility,seo` (móvil, build local) |
