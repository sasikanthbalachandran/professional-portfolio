import { readFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function portfolioPages() {
  return {
    name: 'portfolio-pages',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = new URL(request.url, 'http://localhost').pathname;
        if (!pathname.endsWith('/') && !pathname.endsWith('/index.html')) return next();

        try {
          const { routes } = await server.ssrLoadModule('/src/routes.js');
          const route = routes.find(({ path }) => pathname === `/${path}` || pathname === `/${path}index.html`);
          if (!route) return next();
          const template = await readFile(new URL('./index.html', import.meta.url), 'utf8');
          const { renderPage } = await server.ssrLoadModule('/src/render.jsx');
          const html = await server.transformIndexHtml(request.url, renderPage(template, route));

          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.end(html);
        } catch (error) {
          server.ssrFixStacktrace(error);
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), portfolioPages()],
  base: './',
  appType: 'mpa',
});
