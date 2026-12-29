# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/eventsTest.spec.ts >> Verify Events page search and filter works as expected
- Location: tests/ui-tests/eventsTest.spec.ts:5:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('link', { name: 'Browse Events', exact: true })

```

# Test source

```ts
  1  | import { POManager } from '../../pages/pomanager';
  2  | import { test, expect } from '../../src/fixtures/ui-fixture';
  3  | import eventData from '../../utils/eventsTestData.json';
  4  | 
  5  | test.only('Verify Events page search and filter works as expected', async ({ signedInPage }) => {
  6  |     const pom = new POManager(signedInPage);
  7  |     const homePage = pom.getHomePage();
  8  |     const eventsPage = pom.getEventsPage();
  9  |     const bookEventPage = pom.getBookEventPage();
  10 | 
> 11 |     await homePage.browseEventsButton.click();
     |                                       ^ Error: locator.click: Target page, context or browser has been closed
  12 |     await expect(eventsPage.searchInput).toBeVisible();
  13 |     const eventCard = await eventsPage.searchEvent(eventData.searchKey, eventData.eventType, eventData.city);
  14 |     await expect(eventsPage.eventCards).toHaveCount(1);
  15 | 
  16 |     //Validate the event card title details
  17 |     await expect(eventCard.getByRole('heading')).toHaveText('World Tech Summit');
  18 |     //Validate the ticket price of the first event card
  19 |     await expect(eventCard.locator('p')).toContainText('$');
  20 |     const ticketPrice = await eventCard.locator('p').textContent();
  21 |     //Click on the book now button of the first event card
  22 |     await eventCard.locator(eventsPage.bookNowButton).click();
  23 | 
  24 |     //validate the url after clicking on the book now button and validate the event details on the book event page
  25 |     await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
  26 |     await expect(bookEventPage.eventTitle.first()).toHaveText('World Tech Summit');
  27 |     await expect(bookEventPage.eventLocation).toContainText('Hyderabad');
  28 |     await expect(bookEventPage.eventPrice).toHaveText(`${ticketPrice}`);
  29 | 
  30 |     //Navigate back to the events page and clear the filters and validate that all events are displayed
  31 |     await eventsPage.page.goBack();
  32 | 
  33 |     await eventsPage.clearButton.click();
  34 |     await expect(eventsPage.searchInput).toHaveValue('');
  35 |     await expect(eventsPage.eventTypeDropdown.locator('option:checked')).toHaveText('All Categories');
  36 |     await expect(eventsPage.eventCityDropdown.locator('option:checked')).toHaveText('All Cities');
  37 |     await expect(eventsPage.eventCards.first()).toBeVisible();
  38 |     await expect(eventsPage.eventCards).toHaveCount(3);
  39 | 
  40 |     const allEventCards = await eventsPage.getEventCard();
  41 |     for (const card of allEventCards) {
  42 |         await expect(card.getByRole('heading')).not.toBeNull();
  43 |     }
  44 | 
  45 |     const firstEventCardTitle = await allEventCards[0].getByRole('heading').textContent();
  46 |     const lastEventCardTitle = await allEventCards[allEventCards.length - 1].getByRole('heading').textContent();
  47 | 
  48 |     await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);
  49 | 
  50 | });
  51 | 
  52 | 
```