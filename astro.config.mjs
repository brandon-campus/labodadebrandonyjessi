import { defineConfig } from 'astro/config';

// Dirección pública del sitio (la usan la imagen y los datos que muestra WhatsApp al compartir el link).
// En Vercel se toma sola: VERCEL_PROJECT_PRODUCTION_URL es el dominio principal del proyecto
// (si se conecta un dominio propio, pasa a ser ese). Fuera de Vercel se usa la de respaldo.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'labodadebrandonyjessi.vercel.app';

export default defineConfig({
  site: `https://${dominio}`,
});
