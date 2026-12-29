import { type Page, Locator } from '@playwright/test';
export declare class BookEventPage {
    readonly page: Page;
    readonly eventTitle: Locator;
    readonly eventLocation: Locator;
    readonly eventPrice: Locator;
    readonly ticketCount: Locator;
    readonly ticketIncrement: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly confirmBooking: Locator;
    readonly bookingRefNumber: Locator;
    readonly totalCost: Locator;
    readonly customer: Locator;
    readonly ticketsBought: Locator;
    readonly bookingConfrimation: Locator;
    readonly viewBookingBtn: Locator;
    readonly browseMoreEventBtn: Locator;
    constructor(page: Page);
}
//# sourceMappingURL=bookevent.page.d.ts.map