import { type Page, Locator } from '@playwright/test';
export declare class FinalBookingDetails {
    readonly page: Page;
    readonly breadcrumbBookingId: Locator;
    readonly bookingRefId: Locator;
    readonly bookingStatus: Locator;
    readonly bookingEventTitle: Locator;
    readonly bookingEmail: Locator;
    readonly ticketsBooked: Locator;
    readonly ppTicket: Locator;
    readonly totalPaid: Locator;
    constructor(page: Page);
}
//# sourceMappingURL=finalBookingDetails.page.d.ts.map