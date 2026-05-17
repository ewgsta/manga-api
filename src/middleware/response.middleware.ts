import { Context, Next } from 'hono';

export const responseTime = async (c: Context, next: Next) => {
  const start = Date.now();
  c.set('startTime', start);
  await next();
};

export const formatResponse = <T>(
  data: T,
  startTime: number,
  total?: number
) => {
  const responseTime = Date.now() - startTime;

  if (total !== undefined) {
    return {
      success: true,
      data,
      meta: {
        timestamp: new Date().toISOString(),
        responseTime,
        total,
      },
    };
  }

  return {
    success: true,
    data,
    meta: {
      timestamp: new Date().toISOString(),
      responseTime,
    },
  };
};

export const formatError = (
  message: string,
  code: string,
  startTime: number
) => {
  return {
    success: false,
    error: {
      message,
      code,
    },
    meta: {
      timestamp: new Date().toISOString(),
      responseTime: Date.now() - startTime,
    },
  };
};
