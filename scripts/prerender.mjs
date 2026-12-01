import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

process.env.NODE_ENV = 'production';
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });

try {
  const { renderPage } = await server.ssrLoadModule('/src/render.jsx');
  const { routes, siteUrl } = await server.ssrLoadModule('/src/routes.js');
  const output = resolve('dist');
  const template = await readFile(resolve(output, 'index.html'), 'utf8');

  await Promise.all(routes.map(async (route) => {
    const directory = resolve(output, route.path);
    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, 'index.html'), renderPage(template, route));
  }));

  const urls = routes.map(({ path }) => `  <url><loc>${new URL(path, siteUrl)}</loc></url>`).join('\n');
  await writeFile(resolve(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', siteUrl)}\n`);
  console.log(`Pre-rendered ${routes.length} pages and generated sitemap.xml and robots.txt.`);
} finally {
  await server.close();
}
