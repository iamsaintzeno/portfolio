import react from '@vitejs/plugin-react';
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite';
import takeUForward from './api/takeuforward.ts';
import { metadata, pages } from './src/data/seo.ts';

function registerProfile(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/api/takeuforward', takeUForward);
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

function renderPage(template: string, path: string) {
  const { title, canonical, tags } = metadata(path);
  const head = [
    `<title>${escapeHtml(title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    ...Object.entries(tags).map(([name, value]) => {
      const attr = name.startsWith('og:') ? 'property' : 'name';
      return `<meta ${attr}="${name}" content="${escapeHtml(value)}" />`;
    }),
  ];
  return template.replace('<!-- route metadata -->', head.join('\n    '));
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'takeuforward-profile',
      configureServer: registerProfile,
      configurePreviewServer: registerProfile,
    },
    {
      name: 'development-head',
      apply: 'serve',
      transformIndexHtml(html, ctx) {
        return renderPage(html, ctx.path);
      },
    },
    {
      // Give crawlers a complete head even when they never execute React.
      name: 'static-route-heads',
      enforce: 'post',
      apply: 'build',
      generateBundle(_, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset' || !String(index.source).includes('<!-- route metadata -->')) {
          this.error('Missing index.html metadata marker');
        }
        const template = String(index.source);
        const portrait = Object.keys(bundle).find(file => file.startsWith('assets/portrait-800-'));
        const urls = [];
        for (const path of Object.keys(pages)) {
          const source = renderPage(template, path);
          if (path === '/') {
            index.source = portrait
              ? source.replace('<title>', `<link rel="preload" as="image" fetchpriority="high" href="/${portrait}" />\n    <title>`)
              : source;
          } else {
            this.emitFile({ type: 'asset', fileName: path.slice(1) + '.html', source });
          }
          urls.push(`  <url><loc>${metadata(path).canonical}</loc></url>`);
        }
        this.emitFile({
          type: 'asset', fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
        });
        this.emitFile({
          type: 'asset', fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\nSitemap: ${metadata('/').canonical}sitemap.xml\n`,
        });
      },
    },
  ],
});
