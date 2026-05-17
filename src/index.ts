import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { mangaRoutes } from './routes/manga.routes';
import { healthRoutes } from './routes/health.routes';
import { mediaRoutes } from './routes/media.routes';
import { responseTime } from './middleware/response.middleware';

const app = new Hono();

app.use('/*', cors());
app.use('/*', responseTime);

app.route('/health', healthRoutes);
app.route('/api/manga', mangaRoutes);
app.route('/media', mediaRoutes);

app.notFound((c) => {
  return c.json(
    {
      success: false,
      error: {
        message: 'Endpoint not found',
        code: 'NOT_FOUND',
      },
      meta: {
        timestamp: new Date().toISOString(),
        responseTime: Date.now() - c.get('startTime'),
      },
    },
    404
  );
});

const port = process.env.PORT || 3000;

console.log(`Server running on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};
