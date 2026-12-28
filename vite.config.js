import { defineConfig } from 'vite';

/**
 * El HTML se genera en compilación a partir de src/templates y src/data:
 * el resultado es estático y funciona sin JavaScript (enlaces incluidos).
 */
const pages = { 'index.html': 'renderHome', 'legal.html': 'renderLegal' };

function staticPages() {
  let siteUrl = '';
  return {
    name: 'norden-static-pages',
    async configResolved() {
      siteUrl = (process.env.SITE_URL ?? '').replace(/\/+$/, '');
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(_html, ctx) {
        const file = ctx.path.split('/').pop() || 'index.html';
        const url = new URL('./src/templates/page.js', import.meta.url).href;
        // En desarrollo se carga a través de Vite para reflejar los cambios al instante.
        const mod = ctx.server ? await ctx.server.ssrLoadModule('/src/templates/page.js') : await import(url);
        return mod[pages[file] ?? 'renderHome']();
      },
    },
    handleHotUpdate({ file, server }) {
      if (/src\/(templates|data|config)\//.test(file)) server.ws.send({ type: 'full-reload' });
    },
    generateBundle() {
      const rules = ['User-agent: *', 'Allow: /'];
      if (siteUrl) {
        rules.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`,
        });
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${rules.join('\n')}\n` });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [staticPages()],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  build: {
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
    rollupOptions: { input: ['index.html', 'legal.html'] },
  },
});
