const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const slowMoMs = Number(process.env.PW_SLOW_MO || 0);
/** Chromium: start with a maximized window (use with `npx playwright test --headed`). */
const maximized = process.env.PW_MAXIMIZED === '1';

const launchOptions = {
  ...(slowMoMs > 0 ? { slowMo: slowMoMs } : {}),
  ...(maximized ? { args: ['--start-maximized'] } : {}),
};

/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = {
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL: process.env.BASE_URL || 'https://www.hoyts.co.nz',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ...(Object.keys(launchOptions).length > 0 ? { launchOptions } : {}),
  },
  projects: [
    {
      name: 'desktop',
      use: maximized
        ? { viewport: null }
        : { viewport: { width: 1280, height: 720 } },
    },
  ],
};
