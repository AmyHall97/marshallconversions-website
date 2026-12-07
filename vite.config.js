import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Rewrites /price-guide and /guide-price to /price-guide.html so Page 2
// works in Bolt's preview (dev) and in `npm run preview`.
const rewrites = {
  '/price-guide': '/price-guide.html',
  '/price-guide/': '/price-guide.html',
  '/guide-price': '/price-guide.html',
  '/guide-price/': '/price-guide.html',
};

function cleanUrlRewrite(req, _res, next) {
  if (req.url) {
    const [path, query] = req.url.split('?');
    if (rewrites[path]) req.url = rewrites[path] + (query ? `?${query}` : '');
  }
  next();
}

const cleanUrls = {
  name: 'clean-url-rewrites',
  configureServer(server) {
    server.middlewares.use(cleanUrlRewrite);
  },
  configurePreviewServer(server) {
    server.middlewares.use(cleanUrlRewrite);
  },
};

export default defineConfig({
  base: '/',
  plugins: [cleanUrls],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        priceGuide: resolve(__dirname, 'price-guide.html'),
        guidePrice: resolve(__dirname, 'guide-price.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
});
