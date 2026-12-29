import { type Locator, type Page } from '@playwright/test';

export class EventsPage {
    readonly page: Page;
    readonly eventsHeading: Locator;
    readonly searchInput: Locator;
    readonly generalDropdown: Locator;
    readonly eventTypeDropdown: Locator;
    readonly eventCityDropdown: Locator;
    readonly eventCards: Locator;
    readonly eventCardTitles: Locator;
    readonly eventCardSeatsLeft: Locator;
    readonly eventPrice: Locator;
    readonly bookNowButton: Locator;
    readonly clearButton: Locator;

    constructor(page: Page) {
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

    async searchEvent(eventName: string, eventType?: string, eventCity?: string): Promise<Locator[]> {
        console.log(eventCity, eventType);
        await this.searchInput.fill(eventName);
        await this.searchInput.press('Enter');
        await this.page.waitForLoadState('networkidle');
        //     // if (eventType) {
        //     //     this.page.pause();
        //     //     await this.eventTypeDropdown.click();
        //     //     await this.eventTypeDropdown.selectOption({ label: eventType });
        //     //     await this.page.waitForLoadState('domcontentloaded');
        //     // }
        //     // if (eventCity) {
        //     //     await this.eventCityDropdown.click();
        //     //     await this.eventCityDropdown.selectOption({ label: eventCity });
        //     //     await this.page.waitForLoadState('domcontentloaded');
        // }

        const cards = await this.getEventCard();
        return cards;
    }

    async getEventCard(): Promise<Locator[]> {
        await this.eventCards.first().isVisible();
        return this.eventCards.all();
    }

}
