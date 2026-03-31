/**
 * apps/api/src/index.ts
 *
 * Fastify server entry point.
 * Port: 3001 (3000 is reserved for Next.js admin web)
 */

import Fastify from 'fastify';
import { registerCors } from './plugins/cors.js';
import { registerAuth } from './plugins/auth.js';
import { healthRoutes } from './routes/health.js';

const PORT = Number(process.env['PORT'] ?? 3001);
const HOST = process.env['HOST'] ?? '0.0.0.0';

async function bootstrap(): Promise<void> {
  const app = Fastify({
    logger: {
      level: process.env['NODE_ENV'] === 'production' ? 'warn' : 'info',
    },
  });

  // Plugins
  await registerCors(app);
  await app.register(registerAuth);

  // Routes
  await app.register(healthRoutes);

  // Global error handler — distinguish operational errors from programmer errors
  app.setErrorHandler((error, _request, reply) => {
    app.log.error({ err: error }, 'Unhandled error');
    const statusCode = error.statusCode ?? 500;
    void reply.status(statusCode).send({
      error: statusCode >= 500 ? 'Internal Server Error' : error.message,
    });
  });

  try {
    await app.listen({ port: PORT, host: HOST });
    app.log.info(`API server running on http://localhost:${PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

void bootstrap();
