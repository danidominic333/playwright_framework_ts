"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
console.log(`Using environment: ${process.env.APP_ENV}`);
const environment = process.env.APP_ENV || 'dev';
const envFilePath = path_1.default.resolve(__dirname, `.env.${environment}`);
console.log(`Loading environment variables from ${envFilePath}`);
dotenv_1.default.config({ path: envFilePath, override: true });
/**
 * See https://playwright.dev/docs/test-configuration.
 */
exports.default = (0, test_1.defineConfig)({
    testDir: './tests',
    /* Run tests in files in parallel */
    fullyParallel: false,
    /* Fail the build on CI if you accidentally left test.only in the source code. */
    forbidOnly: !!process.env.CI,
    /* Retry on CI only */
    retries: process.env.CI ? 2 : 0,
    /* Opt out of parallel tests on CI. */
    workers: process.env.CI ? 1 : undefined,
    /* Reporter to use. See https://playwright.dev/docs/test-reporters */
    reporter: [['html', { outputFolder: 'test-results/html' }], ['list'], ['allure-playwright'], ['junit', { outputFile: 'test-results/results.xml' }]],
    /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
    use: {
        /* Base URL to use in actions like `await page.goto('')`. */
        baseURL: 'https://eventhub.rahulshettyacademy.com/login',
        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        trace: 'on-first-retry',
        viewport: { width: 1920, height: 10880 },
        video: {
            mode: 'retain-on-failure',
            size: { width: 640, height: 480 },
        }
    },
    /* Configure projects for major browsers */
    projects: [
        {
            name: 'setup',
            testMatch: '**/auth.setup.ts',
        },
        {
            name: 'chromium',
            use: { ...test_1.devices['Desktop Chrome'] },
        },
        /* Test against branded browsers. */
        // {
        //   name: 'Microsoft Edge',
        //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
        // },
        // {
        //   name: 'Google Chrome',
        //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
        // },
    ],
});
//# sourceMappingURL=playwright.config.js.map