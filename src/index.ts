import { Hono } from 'hono';
import { mangaRoutes } from './routes/manga.routes';
import { healthRoutes } from './routes/health.routes';

const app = new Hono();

app.route('/api/manga', mangaRoutes);
app.route('/health', healthRoutes);

const port = process.env.PORT || 3000;

console.log(`Server running on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};
