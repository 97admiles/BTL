/**
 * apps/api/src/routes/health.ts
 *
 * GET /health — liveness check.
 * No auth required. Used by load balancers and CI smoke tests.
 */

import type { FastifyInstance } from 'fastify';

export async function healthRoutes(app: FastifyInstance): Promise<void> {
  app.get('/health', async (_request, _reply) => {
    return { status: 'ok' };
  });
}
