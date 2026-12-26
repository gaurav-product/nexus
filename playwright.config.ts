import { defineConfig, devices } from '@playwright/test';

// PW_CHROMIUM_PATH lets CI or sandboxes point at an existing Chromium.
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;
// E2E_BASE checks a copy hosted elsewhere, e.g. the live demo on the portfolio site
// (http://127.0.0.1:4173/live/nexus/). Then no local server is started.
const hosted = process.env.E2E_BASE;

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  reporter: [['list']],
  use: { baseURL: hosted || 'http://localhost:4173', launchOptions: { executablePath } },
  webServer: hosted ? undefined : {
    command: 'npm run build -w @nexus/web && npm run preview -w @nexus/web',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
