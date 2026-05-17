import { Hono } from 'hono';
import { serveStatic } from 'hono/bun';

export const mediaRoutes = new Hono();

mediaRoutes.get(
  '/*',
  serveStatic({
    root: './src/db/media',
    rewriteRequestPath: (path) => path.replace(/^\/media/, ''),
  })
);
