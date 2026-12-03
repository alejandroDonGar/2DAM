import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://alejandrodongar.github.io',
  base: '/2DAM',
  redirects: {  // direcciones antiguas de Servicios y Procesos
    '/servicios-y-procesos/ut1-procesos-hilos': '/2DAM/servicios-y-procesos/ut1-procesos/',
    '/servicios-y-procesos/ut2-cliente-servidor-sockets': '/2DAM/servicios-y-procesos/ut3-redes-sockets/',
  },
  integrations: [mdx()],
  markdown: {
    // Mismos colores de código en los dos temas; los cambia la variable CSS
    shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark-default' }, defaultColor: false },
  },
});
