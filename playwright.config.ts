import { defineConfig } from '@playwright/test';

// Run E2E tests against a production build on a dedicated port. The service
// worker only registers in production, so dev mode cannot test offline flows.
const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './e2e',
  timeout: 120_000,
  expect: { timeout: 20_000 },
  use: {
    baseURL: BASE_URL,
    // The bottom navigation is hidden at lg breakpoint (1024px+).
    viewport: { width: 390, height: 844 },
    reducedMotion: 'no-preference',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
  ],
  webServer: {
    command: `npm run build && npx next start -H 0.0.0.0 -p ${PORT}`,
    url: BASE_URL,
    // Always start a fresh production server; never reuse a dev server.
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
