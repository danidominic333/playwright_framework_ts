import { type Page, Locator } from '@playwright/test';

export class MyBookings {
    readonly page: Page;
    readonly bookingCards: Locator;
    readonly clearBookingsLink: Locator;
    readonly viewDetailsBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.bookingCards = this.page.getByTestId('booking-card');
        this.clearBookingsLink = this.page.getByRole('button', { name: 'Clear all bookings' });
        this.viewDetailsBtn = this.page.getByRole('button', { name: 'View Details' });
    }
}