import { LoginPage } from '../../pages/login.page';
import { POManager } from '../../pages/pomanager';
import { test, expect } from '../../src/fixtures/ui-fixture';
import eventData from '../../utils/eventsTestData.json';

test('Verify Events page search and filter works as expected @ui', async ({ signedInPage }) => {
    const pom = new POManager(signedInPage);
    const loginPage = pom.getLoginPage();
    const homePage = pom.getHomePage();
    const eventsPage = pom.getEventsPage();
    const bookEventPage = pom.getBookEventPage();

    await loginPage.goto('');
    await homePage.browseEventsButton.click();
    await expect(eventsPage.searchInput).toBeVisible();
    const eventCards = await eventsPage.searchEvent(eventData.searchKey, eventData.eventType, eventData.city);
    await expect(eventCards).toHaveLength(1);
    const eventCard = eventCards[0];

    //Validate the event card title details
    await expect(eventCard.getByRole('heading', { level: 3 })).toHaveText('World Tech Summit');
    //Validate the ticket price of the first event card
    await expect(eventCard.locator('p')).toContainText('$');
    const ticketPrice = await eventCard.locator('p').textContent();
    //Click on the book now button of the first event card
    await eventCard.locator(eventsPage.bookNowButton).click();

    //validate the url after clicking on the book now button and validate the event details on the book event page
    await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
    await expect(bookEventPage.eventTitle.first()).toHaveText('World Tech Summit');
    await expect(bookEventPage.eventLocation).toContainText('Hyderabad');
    await expect(bookEventPage.eventPrice).toHaveText(`${ticketPrice}`);

    //Navigate back to the events page and clear the filters and validate that all events are displayed
    await eventsPage.page.goBack();

    await eventsPage.clearButton.click();
    await expect(eventsPage.searchInput).toHaveValue('');
    await expect(eventsPage.eventTypeDropdown.locator('option:checked')).toHaveText('All Categories');
    await expect(eventsPage.eventCityDropdown.locator('option:checked')).toHaveText('All Cities');
    await expect(eventsPage.eventCards.first()).toBeVisible();
    await expect(eventsPage.eventCards).toHaveCount(3);

    const allEventCards = await eventsPage.getEventCard();
    for (const card of allEventCards) {
        await expect(card.getByRole('heading')).not.toBeNull();
    }

    const firstEventCardTitle = await allEventCards[0].getByRole('heading').textContent();
    const lastEventCardTitle = await allEventCards[allEventCards.length - 1].getByRole('heading').textContent();

    await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);

});

