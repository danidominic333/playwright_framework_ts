"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ui_fixture_1 = require("../../src/fixtures/ui-fixture");
(0, ui_fixture_1.test)('Verify Events page search and filter works as expected', async ({ homePage, eventsPage, bookEventPage }) => {
    await homePage.browseEventsButton.click();
    await (0, ui_fixture_1.expect)(eventsPage.searchInput).toBeVisible();
    await eventsPage.searchInput.fill('World');
    await eventsPage.eventTypeDropdown.selectOption({ value: 'Conference' });
    await eventsPage.eventCityDropdown.selectOption({ value: 'Hyderabad' });
    await (0, ui_fixture_1.expect)(eventsPage.eventCards).toHaveCount(1);
    //Validate the event card title details
    const eventCards = await eventsPage.getEventCard();
    await (0, ui_fixture_1.expect)(eventCards[0].getByRole('heading')).toHaveText('World Tech Summit');
    //Validate the ticket price of the first event card
    await (0, ui_fixture_1.expect)(eventCards[0].locator('p')).toContainText('$');
    const ticketPrice = await eventCards[0].locator('p').textContent();
    //Click on the book now button of the first event card
    await eventCards[0].locator(eventsPage.bookNowButton).click();
    //validate the url after clicking on the book now button and validate the event details on the book event page
    await (0, ui_fixture_1.expect)(eventsPage.page).toHaveURL(/\/events\/\d+/);
    await (0, ui_fixture_1.expect)(bookEventPage.eventTitle.first()).toHaveText('World Tech Summit');
    await (0, ui_fixture_1.expect)(bookEventPage.eventLocation).toContainText('Hyderabad');
    await (0, ui_fixture_1.expect)(bookEventPage.eventPrice).toHaveText(`${ticketPrice}`);
    //Navigate back to the events page and clear the filters and validate that all events are displayed
    await eventsPage.page.goBack();
    await eventsPage.clearButton.click();
    await (0, ui_fixture_1.expect)(eventsPage.searchInput).toHaveValue('');
    await (0, ui_fixture_1.expect)(eventsPage.eventTypeDropdown.locator('option:checked')).toHaveText('All Categories');
    await (0, ui_fixture_1.expect)(eventsPage.eventCityDropdown.locator('option:checked')).toHaveText('All Cities');
    await (0, ui_fixture_1.expect)(eventsPage.eventCards.first()).toBeVisible();
    await (0, ui_fixture_1.expect)(eventsPage.eventCards).toHaveCount(3);
    const allEventCards = await eventsPage.getEventCard();
    for (const card of allEventCards) {
        await (0, ui_fixture_1.expect)(card.getByRole('heading')).not.toBeNull();
    }
    const firstEventCardTitle = await allEventCards[0].getByRole('heading').textContent();
    const lastEventCardTitle = await allEventCards[allEventCards.length - 1].getByRole('heading').textContent();
    await (0, ui_fixture_1.expect)(firstEventCardTitle).not.toEqual(lastEventCardTitle);
});
//# sourceMappingURL=eventpage.spec.js.map