import { defineConfig, devices } from '@playwright/test';

// Runs against the production build, in the installed Google Chrome (nothing is downloaded).
// ALL_BROWSERS=1 also runs Firefox and WebKit, Safari's engine. CI does; locally they need
// `pnpm exec playwright install --with-deps firefox webkit` first.
// --ignore-lock keeps the server in the foreground when an AI agent runs the tests.
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  workers: 4,
  use: { actionTimeout: 5_000, baseURL: 'http://localhost:4329' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel: 'chrome' } },
    ...(process.env.ALL_BROWSERS
      ? [
          { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } } },
          { name: 'safari', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } },
          { name: 'iphone', use: { ...devices['iPhone 15'] } },
        ]
      : []),
  ],
  webServer: { command: 'pnpm exec astro preview --port 4329 --ignore-lock', url: 'http://localhost:4329/', reuseExistingServer: false },
});
