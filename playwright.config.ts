import { defineConfig, devices } from '@playwright/test'

const BASE_URL = 'http://localhost:4321'

// Run on demand with `pnpm test:e2e`. Not part of pre-push or CI (refactor D12).
export default defineConfig({
  projects: [
    { name: 'setup', testMatch: 'auth.setup.ts' },
    {
      dependencies: ['setup'],
      name: 'chromium',
      testIgnore: 'auth.setup.ts',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  reporter: 'list',
  retries: 0,
  testDir: 'e2e',
  // No traces: they record typed values, and the sign-in forms take the test passwords.
  use: { baseURL: BASE_URL, trace: 'off' },
  webServer: {
    command: 'pnpm dev',
    reuseExistingServer: !process.env.CI,
    url: BASE_URL,
  },
  // One worker: sign-out in one journey must not end another journey's saved session.
  workers: 1,
})
