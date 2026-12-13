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
| Imagen que aparece al compartir el link | `public/og-invitacion.jpg` (1200×630; diseño en `referencia/tarjeta-compartir.html`). Si se cambia, cambiarle también el nombre: WhatsApp guarda la anterior en memoria |
| Dominio | En Vercel se toma solo; el de respaldo está en `astro.config.mjs` |

`referencia/` tiene el HTML original del artefacto, para comparar.

## Publicar en Vercel con dominio propio (jessicaybrandon.com)

El proyecto ya está en Vercel y se publica solo con cada cambio que llega a GitHub.

1. En vercel.com → el proyecto → *Settings → Domains* → agregar `jessicaybrandon.com`. Aceptar también `www.jessicaybrandon.com` redirigiendo al principal.
2. En el proveedor donde se compró el dominio, cargar los registros DNS que indica Vercel (normalmente un **A** para `@` y un **CNAME** para `www`).
3. Cuando Vercel lo marque como válido, volver a publicar (*Deployments → ⋯ → Redeploy*). Así la vista previa de WhatsApp pasa a usar el dominio nuevo; `astro.config.mjs` lo toma solo de Vercel.
4. Opcional: redirigir `labodadebrandonyjessi.vercel.app` a `jessicaybrandon.com` para que los links viejos sigan funcionando.
5. Probar mandando el link por WhatsApp. Si la vista previa no aparece, revisarla en https://www.opengraph.xyz.
