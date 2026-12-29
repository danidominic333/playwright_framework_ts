import { type Page, type Locator } from '@playwright/test';
export declare class LoginPage {
    readonly page: Page;
    readonly signInHeading: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    constructor(page: Page);
    goto(): Promise<void>;
    loginWithCredentials(): Promise<void>;
}
//# sourceMappingURL=login.page.d.ts.map