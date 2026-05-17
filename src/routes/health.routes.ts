import { Hono } from 'hono';
import { formatResponse } from '../middleware/response.middleware';

export const healthRoutes = new Hono();

healthRoutes.get('/', (c) => {
  const startTime = c.get('startTime');
  return c.json(
    formatResponse(
      {
        status: 'ok',
        uptime: process.uptime(),
      },
      startTime
    )
  );
});
