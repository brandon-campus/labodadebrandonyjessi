# Brandon y Jessica · Invitación

Landing de la boda (16 de enero de 2027), hecha con [Astro](https://astro.build).

## Trabajar en local

```bash
npm install
npm run dev       # http://localhost:4321 con recarga automática
npm run build     # genera la versión final en dist/
npm run preview   # sirve dist/ para revisarla
```

## Dónde cambiar cada cosa

| Qué | Dónde |
|---|---|
| Horarios, lugares, mapas, calendario, WhatsApp, datos bancarios, fecha límite | `src/data/boda.ts` |
| Textos y diseño de cada sección | `src/components/*.astro` |
| Colores, fuentes, título y vista previa al compartir | `src/layouts/Base.astro`, `src/pages/index.astro` |
| Fotos (se optimizan solas al hacer build) | `src/assets/` |
| Texturas, SVG y adornos | `public/img/` |
| Imagen que aparece al compartir el link | `public/og.jpg` (1200×630) |
| Dominio | `site` en `astro.config.mjs` |

`referencia/` tiene el HTML original del artefacto, para comparar.

## Publicar en Vercel con dominio propio

1. Subir el proyecto a un repositorio de GitHub.
2. En vercel.com → *Add New Project* → importar el repositorio. Detecta Astro solo; no hace falta configurar nada.
3. En el proyecto → *Settings → Domains* → agregar el dominio (ej. `brandonyjessica.com` y `www.brandonyjessica.com`).
4. En el proveedor donde compraste el dominio, cargar los registros DNS que indica Vercel.
5. Si el dominio final no es `brandonyjessica.com`, cambiarlo en `astro.config.mjs` (lo usa la vista previa de WhatsApp).
6. Probar mandando el link por WhatsApp. Si la vista previa no aparece, revisarla en https://www.opengraph.xyz.
