import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config({ quiet: true });

// Page paths are relative ("register.htm"), so baseURL MUST end with "/".
// Without it, "register.htm" resolves to https://parabank.parasoft.com/register.htm (404)
// and every test hangs until timeout. Normalise it whatever BASE_URL contains.
const RAW_BASE_URL = process.env.BASE_URL || 'https://parabank.parasoft.com/parabank/';
const BASE_URL = RAW_BASE_URL.endsWith('/') ? RAW_BASE_URL : `${RAW_BASE_URL}/`;

export default defineConfig({
  testDir: './tests',
  timeout: 40_000,
  expect: { timeout: 10_000 },
  forbidOnly: !!process.env.CI,        // fail CI if a test.only is left in the code
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : 2,     // the public site is shared, so keep this low
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});