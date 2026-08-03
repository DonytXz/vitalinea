# Vitalínea

Landing page de productos Vitalínea construida con React, styled-components y Vite.

## Desarrollo

Requiere Node.js 20.19 o una versión posterior.

```bash
npm ci
npm run dev
```

La aplicación usa la ruta base `/vitalinea/`, por lo que el servidor local se abre en `http://localhost:5173/vitalinea/`.

## Verificación

```bash
npm run lint
npm test
npm run build
```

Vite genera el sitio estático en `dist`. El workflow `.github/workflows/deploy-pages.yml` valida y despliega automáticamente los cambios de `main` en GitHub Pages.
