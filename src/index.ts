import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { mangaRoutes } from './routes/manga.routes';
import { healthRoutes } from './routes/health.routes';
import { mediaRoutes } from './routes/media.routes';

const app = new Hono();

app.use('/*', cors());

app.route('/health', healthRoutes);
app.route('/api/manga', mangaRoutes);
app.route('/media', mediaRoutes);

const port = process.env.PORT || 3000;

console.log(`Server running on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};
