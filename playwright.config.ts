import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: 'browser.spec.ts',
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:4321', browserName: 'chromium' },
  webServer: {
    command: 'npm run preview -- --port 4321',
    env: { ASTRO_PREVIEW_BACKGROUND: '0' },
    url: 'http://127.0.0.1:4321/website/',
    reuseExistingServer: !process.env.CI,
  },
});
