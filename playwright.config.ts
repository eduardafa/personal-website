import { defineConfig, devices } from '@playwright/test';

// Runs against the production build, in the installed Google Chrome (nothing is downloaded).
// --ignore-lock keeps the server in the foreground when an AI agent runs the tests.
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  workers: 4,
  use: { actionTimeout: 5_000, baseURL: 'http://localhost:4329', channel: 'chrome' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: { command: 'pnpm exec astro preview --port 4329 --ignore-lock', url: 'http://localhost:4329/', reuseExistingServer: false },
});
