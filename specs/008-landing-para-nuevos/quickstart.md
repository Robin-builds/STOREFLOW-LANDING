# Quickstart: cómo comprobar la spec 008

```bash
git rev-parse "landing-v1^{commit}"   # 2fc3233…
npm run verify                        # compila y corre las pruebas
npm run build && npm run start        # para mirarla
```

- Apagar Fundador: `founder.active: false` en `src/content/landing.ts`, compilar y mirar que no quede hueco.
- Lighthouse móvil (instalar requiere permiso): `npx lighthouse http://localhost:3000 --only-categories=performance,accessibility,seo`
- Antes de publicar: la vista previa muestra la nueva y `conoce.almaceo.cl` la actual.
- Después de publicar: los 4 botones abren Google Play y `storeflow-landing-eight.vercel.app` redirige a la nueva.
