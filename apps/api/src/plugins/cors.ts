/**
 * apps/api/src/plugins/cors.ts
 *
 * CORS configuration plugin.
 * Development: allow localhost origins for web (3000) and Expo (8081/19000).
 * Production: restrict to actual domain origins via environment variable.
 */

import cors from '@fastify/cors';
import type { FastifyInstance } from 'fastify';

export async function registerCors(app: FastifyInstance): Promise<void> {
  const isDev = process.env['NODE_ENV'] !== 'production';

  await app.register(cors, {
    origin: isDev
      ? [
          'http://localhost:3000', // Next.js admin web
          'http://localhost:8081', // Expo web
          'http://localhost:19000', // Expo DevTools
        ]
      : (process.env['ALLOWED_ORIGINS'] ?? '').split(',').filter(Boolean),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });
}
