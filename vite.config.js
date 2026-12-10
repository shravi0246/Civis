import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-react-home',
      enforce: 'pre',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const rawUrl = req.url || '';
          const pathname = rawUrl.split('?')[0];
          const query = rawUrl.includes('?') ? rawUrl.slice(rawUrl.indexOf('?')) : '';

          // If specifically requesting the original HTML backup via ?backup=true, pass through
          if (query.includes('backup=true')) {
            return next();
          }

          // If visiting root or index.html, serve the React app (react.html)
          if (pathname === '/' || pathname === '/index.html') {
            try {
              const html = fs.readFileSync(resolve(process.cwd(), 'react.html'), 'utf-8');
              const transformed = await server.transformIndexHtml('/react.html', html);
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.statusCode = 200;
              res.end(transformed);
              return;
            } catch (err) {
              return next(err);
            }
          }

          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'react.html'
      }
    }
  },
  server: {
    port: 5173,
    open: true,
    fs: {
      allow: ['..', 'D:/projects/crimepro3', 'D:/crimepro3', process.cwd()]
    }
  }
});
