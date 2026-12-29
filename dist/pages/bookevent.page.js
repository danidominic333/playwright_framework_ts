"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookEventPage = void 0;
const test_1 = require("@playwright/test");
class BookEventPage {
    page;
    eventTitle;
    eventLocation;
    eventPrice;
    // booking user info section
    ticketCount;
    ticketIncrement;
    nameInput;
    emailInput;
    phoneInput;
    confirmBooking;
    //Booking confirmation details
    bookingRefNumber;
    totalCost;
    customer;
    ticketsBought;
    bookingConfrimation;
    viewBookingBtn;
    browseMoreEventBtn;
    constructor(page) {
        this.page = page;
        this.eventTitle = this.page.getByRole('heading');
        this.eventLocation = this.page.locator('p:text-is("Venue") + p');
        this.eventPrice = this.page.locator('p:text-is("Price per ticket") + p');
        // booking user info section
        this.ticketCount = this.page.locator('#ticket-count');
        this.ticketIncrement = this.page.locator('#ticket-count ~ button');
        this.nameInput = page.getByPlaceholder('Your full name');
        this.emailInput = page.getByPlaceholder('you@email.com');
        this.phoneInput = page.locator('#phone');
        this.confirmBooking = page.getByRole('button', { name: 'Confirm Booking' });
        //booking confirmation section
        this.bookingConfrimation = this.page.getByText('Your tickets are reserved.');
        this.bookingRefNumber = this.page.locator('.booking-ref');
        this.totalCost = this.page.locator('span:text-is("Total") + span');
        this.customer = this.page.locator('span:text-is("Customer") + span');
        this.ticketsBought = this.page.locator('span:text-is("Tickets") + span');
        this.viewBookingBtn = this.page.getByRole('button', { name: 'View My Bookings' });
        this.browseMoreEventBtn = this.page.getByRole('button', { name: 'Browse More Events' });
    }
}
exports.BookEventPage = BookEventPage;
//# sourceMappingURL=bookevent.page.js.map