// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.cimopc.org',
  output: 'static',
  server: {
    host: true, // escucha en 0.0.0.0 — necesario para probar desde otro dispositivo en la red
    port: 8080,
  },
  preview: {
    host: true,
    port: 8080,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    '/delegaciones-2': '/delegaciones',
  },
  integrations: [sitemap()],
});
