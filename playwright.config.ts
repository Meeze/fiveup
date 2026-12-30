import { defineConfig } from '@playwright/test';

const baseURL = process.env.FIVEUP_TEST_URL ?? 'http://127.0.0.1:4201';
export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL,
    reducedMotion: 'reduce',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
  ],
  webServer: process.env.FIVEUP_TEST_URL
    ? undefined
    : {
        command: 'npm start -- --host 127.0.0.1 --port 4201 --no-open',
        url: baseURL,
        timeout: 90000,
      },
});
