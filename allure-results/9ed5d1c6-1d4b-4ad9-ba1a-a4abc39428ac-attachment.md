# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/eventpage.spec.ts >> Verify Events page search and filter works as expected
- Location: tests/ui-tests/eventpage.spec.ts:3:6

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('p:text-is("Price per ticket") + p')
Expected: "$$1,500"
Received: "$1,500"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('p:text-is("Price per ticket") + p') with timeout 5000ms
  - waiting for locator('p:text-is("Price per ticket") + p')
    14 × locator resolved to <p class="text-sm text-gray-800 font-medium mt-0.5">$1,500</p>
       - unexpected value "$1,500"

```

```yaml
- paragraph: $1,500
```

# Test source

```ts
  1  | import { test, expect } from '../../src/fixtures/ui-fixture';
  2  | 
  3  | test.only('Verify Events page search and filter works as expected', async ({ homePage, eventsPage, bookEventPage }) => {
  4  |     await homePage.browseEventsButton.click();
  5  |     await expect(eventsPage.searchInput).toBeVisible();
  6  |     await eventsPage.searchInput.fill('World');
  7  |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Conference' });
  8  |     await eventsPage.eventCityDropdown.selectOption({ value: 'Hyderabad' });
  9  |     await expect(eventsPage.eventCards).toHaveCount(1);
  10 |     await eventsPage.page.pause();
  11 |     //Validate the event card title details
  12 |     const eventCards = await eventsPage.getEventCard();
  13 |     await expect(eventCards[0].getByRole('heading')).toHaveText('World Tech Summit');
  14 |     //Validate the ticket price of the first event card
  15 |     await expect(eventCards[0].locator('p')).toContainText('$');
  16 |     const ticketPrice = await eventCards[0].locator('p').textContent();
  17 |     //Click on the book now button of the first event card
  18 |     await eventCards[0].locator(eventsPage.bookNowButton).click();
  19 | 
  20 |     //validate the url after clicking on the book now button and validate the event details on the book event page
  21 |     await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
  22 |     await expect(bookEventPage.eventTitle.first()).toHaveText('World Tech Summit');
  23 |     await expect(bookEventPage.eventLocation).toContainText('Hyderabad');
> 24 |     await expect(bookEventPage.eventPrice).toHaveText(`$${ticketPrice}`);
     |                                            ^ Error: expect(locator).toHaveText(expected) failed
  25 | 
  26 |     //Navigate back to the events page and clear the filters and validate that all events are displayed
  27 |     await eventsPage.page.goBack();
  28 | 
  29 |     await eventsPage.clearButton.click();
  30 |     const allEventCards = await eventsPage.getEventCard();
  31 |     expect(allEventCards.length).toBeGreaterThan(3);
  32 | 
  33 |     for (const card of allEventCards) {
  34 |         await expect(card.getByRole('heading')).not.toBeNull();
  35 |     }
  36 | 
  37 |     const firstEventCardTitle = await allEventCards[0].getByRole('heading').textContent();
  38 |     const lastEventCardTitle = await allEventCards[allEventCards.length - 1].getByRole('heading').textContent();
  39 | 
  40 |     await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);
  41 | 
  42 | 
  43 | });
```