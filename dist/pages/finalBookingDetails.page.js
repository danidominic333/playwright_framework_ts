"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinalBookingDetails = void 0;
const test_1 = require("@playwright/test");
class FinalBookingDetails {
    page;
    breadcrumbBookingId;
    bookingRefId;
    bookingStatus;
    bookingEventTitle;
    //Customer details
    bookingEmail;
    //Payment Summary
    ticketsBooked;
    ppTicket;
    totalPaid;
    constructor(page) {
        this.page = page;
        this.breadcrumbBookingId = this.page.locator('nav a~span.text-gray-900');
        this.bookingRefId = this.page.locator('text-indigo-600').filter({ has: this.page.locator('.bg-emerald-100') });
        this.bookingEventTitle = this.page.locator('div:has(> span:has-text("confirmed")) + h1');
        this.bookingStatus = this.page.locator('.bg-emerald-100');
        this.bookingEmail = this.page.locator('span:text-is("Email") + span');
        this.ticketsBooked = this.page.locator('span:text-is("Tickets") + span');
        this.totalPaid = this.page.locator('span:text-is("Total Paid") + span');
        this.ppTicket = this.page.locator('span:text-is("Price per ticket") + span');
    }
}
exports.FinalBookingDetails = FinalBookingDetails;
//# sourceMappingURL=finalBookingDetails.page.js.map