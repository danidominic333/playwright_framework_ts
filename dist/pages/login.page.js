"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginPage = void 0;
const test_1 = require("@playwright/test");
class LoginPage {
    page;
    signInHeading;
    usernameInput;
    passwordInput;
    loginButton;
    constructor(page) {
        this.page = page;
        this.signInHeading = page.getByRole('heading', { name: 'Sign in to EventHub' });
        this.usernameInput = this.page.getByPlaceholder('you@email.com');
        this.passwordInput = this.page.getByLabel('password');
        this.loginButton = this.page.getByRole('button', { name: 'Sign In' });
    }
    async goto() {
        // await this.page.goto(process.env.LOGIN_URL || 'https://eventhub.rahulshettyacademy.com/login');
        await this.page.goto('');
    }
    async loginWithCredentials() {
        await this.usernameInput.fill(process.env.USERNAME || '');
        await this.passwordInput.fill(process.env.PASSWORD || '');
        await this.loginButton.click();
    }
}
exports.LoginPage = LoginPage;
//# sourceMappingURL=login.page.js.map