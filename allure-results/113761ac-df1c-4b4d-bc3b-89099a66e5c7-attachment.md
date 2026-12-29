# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/eventpage.spec.ts >> Verify Events page search and filter works as expected
- Location: tests/ui-tests/eventpage.spec.ts:3:6

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  getByRole('combobox').filter({ has: locator('option').filter({ hasText: 'All Categories' }) })
Expected: "All Categories"
Received: ""
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" getByRole('combobox').filter({ has: locator('option').filter({ hasText: 'All Categories' }) }) with timeout 5000ms
  - waiting for getByRole('combobox').filter({ has: locator('option').filter({ hasText: 'All Categories' }) })
    14 × locator resolved to <select class="↵          w-full px-3 py-2 rounded-lg border text-sm text-gray-900 bg-white↵          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent↵          transition-colors duration-150 appearance-none cursor-pointer↵          border-gray-300 hover:border-gray-400↵        ">…</select>
       - unexpected value ""

```

```yaml
- combobox:
  - option "All Categories" [selected]
  - option "🎙 Conference"
  - option "🎵 Concert"
  - option "⚽ Sports"
  - option "🛠 Workshop"
  - option "🎉 Festival"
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
  24 |     await expect(bookEventPage.eventPrice).toHaveText(`${ticketPrice}`);
  25 | 
  26 |     //Navigate back to the events page and clear the filters and validate that all events are displayed
  27 |     await eventsPage.page.goBack();
  28 | 
  29 |     await eventsPage.clearButton.click();
  30 |     await expect(eventsPage.searchInput).toHaveValue('');
> 31 |     await expect(eventsPage.eventTypeDropdown).toHaveValue('All Categories');
     |                                                ^ Error: expect(locator).toHaveValue(expected) failed
  32 |     await expect(eventsPage.eventCityDropdown).toHaveValue('All Cities');
  33 |     const allEventCards = await eventsPage.getEventCard();
  34 |     expect(allEventCards.length).toBeGreaterThan(3);
  35 | 
  36 |     for (const card of allEventCards) {
  37 |         await expect(card.getByRole('heading')).not.toBeNull();
  38 |     }
  39 | 
  40 |     const firstEventCardTitle = await allEventCards[0].getByRole('heading').textContent();
  41 |     const lastEventCardTitle = await allEventCards[allEventCards.length - 1].getByRole('heading').textContent();
  42 | 
  43 |     await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);
  44 | 
  45 | 
  46 | });
```