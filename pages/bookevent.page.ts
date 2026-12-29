import { type Page, Locator } from '@playwright/test';

export class BookEventPage {
    readonly page: Page;
    readonly eventTitle: Locator;
    readonly eventLocation: Locator;
    readonly eventPrice: Locator;

    // booking user info section
    readonly ticketCount: Locator;
    readonly ticketIncrement: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly confirmBooking: Locator;

    //Booking confirmation details
    readonly bookingRefNumber: Locator;
    readonly totalCost: Locator;
    readonly customer: Locator;
    readonly ticketsBought: Locator;
    readonly bookingConfrimation: Locator;
    readonly viewBookingBtn: Locator;
    readonly browseMoreEventBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.eventTitle = this.page.getByRole('heading', { level: 1 });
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