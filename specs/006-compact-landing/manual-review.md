# Registro de revisión manual

Lo lee `npm run verify`: una fila cuenta solo si tiene fecha (AAAA-MM-DD).

| SC | FR | Fecha | Quién revisó | Evidencia |
|----|----|-------|--------------|-----------|
| SC-011 (Lighthouse móvil: puntajes y comando) | | 2026-12-23 | Claude (agente) | Rendimiento 99, accesibilidad 100, SEO 100. `npx lighthouse http://localhost:3000 --only-categories=performance,accessibility,seo` (móvil, build local) |
| SC-012 (el owner recorre la página en su celular) | | | | |
