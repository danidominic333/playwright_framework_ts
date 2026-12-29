"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsPage = void 0;
const test_1 = require("@playwright/test");
class EventsPage {
    page;
    eventsHeading;
    searchInput;
    generalDropdown;
    eventTypeDropdown;
    eventCityDropdown;
    eventCards;
    eventCardTitles;
    eventCardSeatsLeft;
    eventPrice;
    bookNowButton;
    clearButton;
    constructor(page) {
        this.page = page;
        this.eventsHeading = page.getByRole('heading', { name: 'Upcoming Events' });
        this.searchInput = page.getByPlaceholder('Search events, venues…');
        this.generalDropdown = page.getByRole('combobox');
        this.eventTypeDropdown = this.generalDropdown.filter({ has: this.page.locator('option', { hasText: 'All Categories' }) });
        this.eventCityDropdown = this.generalDropdown.filter({ has: this.page.locator('option', { hasText: 'All Cities' }) });
        this.eventCards = page.getByTestId('event-card');
        this.eventCardTitles = this.page.locator('a>h3');
        this.eventPrice = this.page.locator('div:has(+ button#book-now-btn)>p');
        this.eventCardSeatsLeft = this.page.locator('div:has(+ button#book-now-btn)>span');
        this.bookNowButton = page.getByTestId('book-now-btn');
        this.clearButton = page.getByRole('button', { name: 'Clear filters' });
    }
    async searchEvent(eventName, eventType, eventCity) {
        await this.searchInput.fill(eventName);
        if (eventType) {
            await this.eventTypeDropdown.selectOption({ label: eventType });
        }
        if (eventCity) {
            await this.eventCityDropdown.selectOption({ label: eventCity });
        }
        await this.searchInput.press('Enter');
    }
    async getEventCard() {
        return this.eventCards.all();
    }
}
exports.EventsPage = EventsPage;
//# sourceMappingURL=events.page.js.map