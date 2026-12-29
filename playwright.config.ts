import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
console.log(`Using environment: ${process.env.APP_ENV}`);
const environment = process.env.APP_ENV || 'dev';
const envFilePath = path.resolve(__dirname, `.env.${environment}`);
console.log(`Loading environment variables from ${envFilePath}`);
dotenv.config({ path: envFilePath, override: true });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 4,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html', { outputFolder: 'test-results/html' }], ['list'], ['allure-playwright'], ['junit', { outputFile: 'test-results/results.xml' }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://eventhub.rahulshettyacademy.com/',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    viewport: { width: 1920, height: 10880 },
    video: {
      mode: 'retain-on-failure',
      size: { width: 640, height: 480 },
    },
    screenshot: 'only-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium ui',
      testMatch: '**/ui-tests/**/*.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'api tests',
      testMatch: '**/api-tests/**/*.spec.ts',
      use: {
        baseURL: 'https://rahulshetty.com',
      }
    },
    {
      name: 'hybrid tests',
      testMatch: '**/hybrid-tests/**/*.spec.ts',
      use: {
        baseURL: 'https://rahulshetty.com',
      }
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 15'] },
    // },
  ],
});
