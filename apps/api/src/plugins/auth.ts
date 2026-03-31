/**
 * apps/api/src/plugins/auth.ts
 *
 * JWT authentication middleware skeleton.
 * Sprint 0: Establishes the decorator pattern used in Sprint 1 (Kakao OAuth).
 *
 * How it works:
 * 1. Routes that require auth call `request.authenticate()` as the first step.
 * 2. The middleware reads the Bearer token from Authorization header.
 * 3. Verifies against JWT_SECRET and attaches decoded user info to request.
 *
 * Why decorator pattern instead of a global hook:
 * Public routes (health check, auth callbacks) must not require a token.
 * Per-route opt-in is safer and more explicit than global opt-out.
 */

import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import fp from 'fastify-plugin';
import jwt from 'jsonwebtoken';

export interface AuthenticatedUser {
  userId: string;
  email: string | null;
}

// Augment Fastify's request interface so TypeScript knows about the decorator
declare module 'fastify' {
  interface FastifyRequest {
    authenticate: () => Promise<AuthenticatedUser>;
    currentUser: AuthenticatedUser | null;
  }
}

async function authPlugin(app: FastifyInstance): Promise<void> {
  const jwtSecret = process.env['JWT_SECRET'];
  if (!jwtSecret) {
    throw new Error('JWT_SECRET environment variable is required');
  }

  app.decorateRequest('currentUser', null);

  // authenticate() is called inside route handlers that require auth
  app.decorateRequest('authenticate', async function (this: FastifyRequest): Promise<AuthenticatedUser> {
    const authHeader = this.headers['authorization'];
    if (!authHeader?.startsWith('Bearer ')) {
      throw app.httpErrors.unauthorized('Missing or malformed Authorization header');
    }

    const token = authHeader.slice(7);
    try {
      const decoded = jwt.verify(token, jwtSecret) as AuthenticatedUser;
      this.currentUser = decoded;
      return decoded;
    } catch {
      throw app.httpErrors.unauthorized('Invalid or expired token');
    }
  });
}

// Wrap with fastify-plugin so decorators are visible outside the plugin scope
export const registerAuth = fp(authPlugin, {
  name: 'auth',
});
