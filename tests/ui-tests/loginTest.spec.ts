import { log } from 'node:console';
import { test, expect } from '../../src/fixtures/ui-fixture';
import loginTestData from '../../utils/loginTestData.json';


test('Verify Login page loads as expected @regression', async ({ pomanager }) => {
    const loginPage = pomanager.getLoginPage();
    await loginPage.goto('login');
    await expect(loginPage.signInHeading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
});

test('Verify login page url is as expected when navigated to /booking without logging in @regression', async ({ pomanager }) => {
    const loginPage = pomanager.getLoginPage();
    await loginPage.goto('booking');
    await loginPage.page.waitForLoadState('networkidle');
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.page).toHaveURL(/login/);
    await expect(loginPage.loginButton).toBeVisible();
});

test('Verify login with valid credentials @regression', async ({ pomanager }) => {
    const loginPage = pomanager.getLoginPage();
    const homePage = pomanager.getHomePage();
    await loginPage.goto('login');
    await loginPage.loginWithCredentials();
    await expect(homePage.welcomeMessage).toBeVisible();
    await expect(homePage.loggedInUser).toHaveText(loginTestData.username);
    await expect(homePage.logoutBtn).toBeVisible();
});