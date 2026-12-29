import { type Page, type Locator } from '@playwright/test';

export class HomePage {

    readonly welcomeMessage: Locator;
    readonly browseEventsButton: Locator;
    readonly loggedInUser: Locator;
    readonly logoutBtn: Locator;

    constructor(readonly page: Page) {
        this.welcomeMessage = this.page.locator('text=Discover & Book');
        this.browseEventsButton = this.page.getByRole('link', { name: 'Browse Events', exact: true });
        this.loggedInUser = this.page.getByTestId('user-email-display');
        this.logoutBtn = this.page.getByTestId('logout-btn');
    }

}