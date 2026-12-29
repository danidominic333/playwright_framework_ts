"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyBookings = void 0;
const test_1 = require("@playwright/test");
class MyBookings {
    page;
    bookingCards;
    clearBookingsLink;
    viewDetailsBtn;
    constructor(page) {
        this.page = page;
        this.bookingCards = this.page.getByTestId('booking-card');
        this.clearBookingsLink = this.page.getByRole('button', { name: 'Clear all bookings' });
        this.viewDetailsBtn = this.page.getByRole('button', { name: 'View Details' });
    }
}
exports.MyBookings = MyBookings;
//# sourceMappingURL=mybookings.page.js.map