import { type Page, Locator } from '@playwright/test';

export class SharedComponents {
    readonly page: Page;
    readonly myBookingsTab: Locator;
    readonly eventsTab: Locator;
    readonly homeTab: Locator;

    constructor(page: Page) {
        this.page = page;
        this.myBookingsTab = this.page.getByTestId('nav-bookings');
        this.eventsTab = this.page.getByTestId('nav-events');
        this.homeTab = this.page.getByTestId('nav-home');
    }
}