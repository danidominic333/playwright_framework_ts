import { type Locator, type Page } from '@playwright/test';
export declare class EventsPage {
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
    constructor(page: Page);
    searchEvent(eventName: string, eventType?: string, eventCity?: string): Promise<void>;
    getEventCard(): Promise<Locator[]>;
}
//# sourceMappingURL=events.page.d.ts.map