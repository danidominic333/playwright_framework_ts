import { test as baseTest, expect, Page } from '@playwright/test';
import { POManager } from '../../pages/pomanager';
import path from 'path';
import fs from 'fs';


type myPagesType = {
    pomanager: POManager,
    testData: unknown,
    signedInPage: Page;
}

const authFile = path.resolve(__dirname, '../../.auth/state.json');

export const test = baseTest.extend<myPagesType>({
    // 1. Page Object Manager built from the current page
    pomanager: async ({ page }, use) => {
        const pomanager = new POManager(page);
        await use(pomanager);
    },
    // 2. Loads JSON data from utils/<spec-name>.json matching the running spec file
    testData: async ({ }, use, testInfo) => {
        // e.g., "scenario2.spec.ts" -> "scenario2.json"
        const specFileName = path.basename(testInfo.file);
        const jsonFileName = specFileName.replace(/\.spec\.(ts|js)$/, '.json');
        const dataPath = path.resolve(__dirname, '../utils', jsonFileName);

        const rawData = fs.readFileSync(dataPath, 'utf-8');
        const parsedData = JSON.parse(rawData);

        await use(parsedData);
    },

    // 3. Opens a new browser context from saved auth state, hands page to test, closes context
    signedInPage: async ({ browser }, use) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await use(page);
        await context.close();
    }
});

export { expect } from '@playwright/test';
