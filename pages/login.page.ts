import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly signInHeading: Locator;
    readonly usernameInput: Locator
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.signInHeading = page.getByRole('heading', { name: 'Sign in to EventHub' });
        this.usernameInput = this.page.getByPlaceholder('you@email.com');
        this.passwordInput = this.page.getByLabel('password');
        this.loginButton = this.page.getByRole('button', { name: 'Sign In' });
    }

    async goto(path: string) {
        // await this.page.goto(process.env.LOGIN_URL || 'https://eventhub.rahulshettyacademy.com/login');
        await this.page.goto(path);
    }

    async loginWithCredentials() {
        await this.usernameInput.fill(process.env.USERNAME || '');
        await this.passwordInput.fill(process.env.PASSWORD || '');
        await this.loginButton.click();
    }

}