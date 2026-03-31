/**
 * packages/db/src/client.ts
 *
 * Prisma Client singleton.
 * Why singleton: Prisma warns about multiple instances in development (Next.js hot-reload).
 * Pattern adapted from Prisma's official Next.js guidance.
 */

import { PrismaClient } from '../generated/client/index.js';

// Extend globalThis to avoid TypeScript errors on the dev-mode singleton cache
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

function createPrismaClient(): PrismaClient {
  return new PrismaClient({
    log:
      process.env['NODE_ENV'] === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
  });
}

// In development, reuse the existing instance across hot-reloads.
// In production, always create a fresh instance (globalThis is not shared between invocations).
export const db: PrismaClient =
  process.env['NODE_ENV'] === 'production'
    ? createPrismaClient()
    : (globalThis.__prisma ?? (globalThis.__prisma = createPrismaClient()));

export { PrismaClient };
