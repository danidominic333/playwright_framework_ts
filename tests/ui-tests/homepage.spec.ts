import { test, expect } from '../../src/fixtures/ui-fixture';
import mockEventData from '../../utils/mockEvents.json';
// import filteredEventData from '../../utils/mockEvents.json';
import { Route } from '@playwright/test';
import { POManager } from '../../pages/pomanager';


test('Verify /GET events api can be intercepted and send back mocked response', async ({ signedInPage }) => {

    const pm = new POManager(signedInPage);
    const loginPage = pm.getLoginPage();
    const homePage = pm.getHomePage();
    const eventsPage = pm.getEventsPage();
    const bookEventPage = pm.getBookEventPage();

    homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12', async (route: Route) => {
        const response = await route.fetch();
        await route.fulfill({ response, json: mockEventData })
    });

    // homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events?category=Conference&city=Hyderabad&page=1&limit=12', async (route: Route) => {
    //     const response = await route.fetch();
    //     await route.fulfill({ response, json: filteredEventData })
    // });
    // homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events/4', async (route: Route) => {
    //     const formattedJson = {
    //         "success": true,
    //         "data": filteredEventData.data,
    //     }
    //     await route.fulfill({
    //         status: 200,
    //         contentType: 'application/json', json: formattedJson
    //     })
    // });

    await loginPage.goto('');
    await homePage.browseEventsButton.click();
    await expect(eventsPage.searchInput).toBeVisible();
    await eventsPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12');
    await expect(eventsPage.eventCards).toHaveCount(4);
    for (const title of await eventsPage.eventCardTitles.all()) {
        await expect(title).not.toHaveText('World Tech Summit');
    }

    const eventCards = eventsPage.eventCards;
    for (const event of mockEventData.data) {
        // Scope to the specific card containing this event's unique title
        const card = eventCards.filter({ hasText: event.title });

        // Validate price and available seats
        const formattedPrice = Number(event.price).toLocaleString("en-US");
        await expect(card).toContainText(String(formattedPrice));
        await expect(card).toContainText(String(event.availableSeats));
        if (event.availableSeats === 3) {
            await expect(card).toContainText('seats left!')
        } else {
            await expect(card).toContainText('seats available')
        }

    }

    // await eventsPage.page.pause();
    // await eventsPage.eventCityDropdown.selectOption('Hyderabad');
    // await eventsPage.eventTypeDropdown.selectOption('Conference');
    // await eventsPage.bookNowButton.click();
    // await bookEventPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/events/4');
    // await expect(bookEventPage.page).toHaveURL(/\/4$/);



    // await expect(bookEventPage.eventTitle.first()).toHaveText('Test Conference in Hyderabad');
    // await expect(bookEventPage.ticketCount).toHaveText('1');
    // await bookEventPage.ticketIncrement.click();
    // await expect(bookEventPage.ticketCount).toHaveText('2');
    // await expect(bookEventPage.totalCost).toContainText(String(2 * 2000));

});