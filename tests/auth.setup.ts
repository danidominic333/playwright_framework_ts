import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import path from 'path';

const authFile = path.join(process.cwd(), '../.auth/state.json');

setup('authenticate', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new LoginPage(page);
    await loginPage.goto('login');
    await loginPage.loginWithCredentials();

    // Wait until authentication settles (e.g., redirected away from /login)
    await expect(loginPage.page).not.toHaveURL(/\/login/);

    // Save storage state (cookies + localStorage)
    await page.context().storageState({ path: authFile });
    await context.close();
});
