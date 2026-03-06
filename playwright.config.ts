import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: 4,
  timeout: 120000,

  reporter: [
    // Always: human-readable console output
    ['list'],
    // Always: JSON for CI parsing and dorny/test-reporter
    ['json', { outputFile: 'reports/e2e/results.json' }],
    // Always: rich HTML report with screenshots & traces
    ['html', { outputFolder: 'reports/e2e/html', open: 'never' }],
    // In CI: GitHub Actions annotations (inline PR comments on failures)
    ...(process.env.CI ? [['github'] as ['github']] : []),
  ],

  use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    // On failure: capture screenshot, video, and trace for debugging
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 15000,
    navigationTimeout: 30000,
    // Store artifacts in a predictable location for upload
    testIdAttribute: 'data-testid',
  },

  // Store test artifacts (screenshots, videos, traces) here
  outputDir: 'test-results/',

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
