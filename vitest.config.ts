import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Workspace mode: include tests from all packages
    // apps/* tests are excluded here — they belong to app-specific vitest configs
    include: ['packages/*/src/**/*.test.ts', 'packages/*/src/**/*.spec.ts'],
    environment: 'node',
    globals: false,
    coverage: {
      provider: 'v8',
      include: ['packages/*/src/**/*.ts'],
      exclude: ['packages/*/src/**/*.test.ts', 'packages/*/src/**/*.spec.ts'],
    },
  },
});
