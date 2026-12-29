import { type Page, Locator } from '@playwright/test';

export class FinalBookingDetails {
    readonly page: Page;

    readonly breadcrumbBookingId: Locator;
    readonly bookingRefId: Locator;
    readonly bookingStatus: Locator;
    readonly bookingEventTitle: Locator;

    //Customer details
    readonly bookingEmail: Locator;

    //Payment Summary
    readonly ticketsBooked: Locator;
    readonly ppTicket: Locator;
    readonly totalPaid: Locator;
    //refund
    readonly refundLink: Locator;
    readonly refundResult: Locator;
    readonly refundSpinner: Locator;
    //cancel btn
    readonly cancelBookingBtn: Locator;
    readonly cancelConfirmBtn: Locator;
    readonly cancelPopUp: Locator;
    readonly cancelSuccessMsg: Locator;


    constructor(page: Page) {
        this.page = page;
        this.breadcrumbBookingId = this.page.locator('nav a~span.text-gray-900');
        this.bookingRefId = this.page.locator('text-indigo-600').filter({ has: this.page.locator('.bg-emerald-100') });
        this.bookingEventTitle = this.page.locator('div:has(> span:has-text("confirmed")) + h1');
        this.bookingStatus = this.page.locator('.bg-emerald-100');
        this.bookingEmail = this.page.locator('span:text-is("Email") + span');
        this.ticketsBooked = this.page.locator('span:text-is("Tickets") + span');
        this.totalPaid = this.page.locator('span:text-is("Total Paid") + span');
        this.ppTicket = this.page.locator('span:text-is("Price per ticket") + span');
        this.refundLink = this.page.getByTestId('check-refund-btn');
        this.refundResult = this.page.getByTestId('refund-result').locator('span > strong');
        this.refundSpinner = this.page.getByLabel("Loading");
        this.cancelBookingBtn = this.page.getByRole('button', { name: 'Cancel Booking' });
        this.cancelConfirmBtn = this.page.getByTestId('confirm-dialog-yes');
        this.cancelPopUp = this.page.getByRole('dialog');
        this.cancelSuccessMsg = this.page.getByText('Booking cancelled successfully');
    }

    async checkRefundEligibility() {
        await this.refundLink.click();
        await this.refundSpinner.waitFor({ state: 'hidden', timeout: 5000 });
    }

    async cancelBooking() {
        await this.cancelBookingBtn.click();
        await this.cancelPopUp.waitFor({ state: 'visible', timeout: 5000 });
        await this.cancelConfirmBtn.click();
        await this.cancelSuccessMsg.waitFor({ state: 'visible', timeout: 5000 });
        await this.cancelSuccessMsg.waitFor({ state: 'hidden', timeout: 5000 });

    }
}