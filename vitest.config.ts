/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config'

export default getViteConfig({
  test: {
    coverage: {
      exclude: ['src/**/__tests__/**', 'src/schema-types/**'],
      include: ['src/**/*.{ts,tsx}'],
      provider: 'v8',
      // Ratchet: measured on phase 10 (statements 45.04, branches 41.24, functions 43.58, lines 44.8), rounded down.
      thresholds: {
        branches: 41,
        functions: 43,
        lines: 44,
        statements: 45,
      },
    },
    environment: 'jsdom',
    globals: true,
    include: ['src/**/__tests__/**/*.{test,spec}.{ts,tsx}'],
    setupFiles: ['src/test/setup.ts'],
  },
})
