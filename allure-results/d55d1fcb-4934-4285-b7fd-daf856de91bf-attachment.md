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

Locator:  getByTestId('event-card').first().filter({ has: locator('h3') })
Expected: "World Tech Summit"
Received: "ConferenceFeaturedWorld Tech SummitSat, 18 AprHyderabad, Hitech city, Hyderabad$1,5008 seats left!Book Now"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" getByTestId('event-card').first().filter({ has: locator('h3') }) with timeout 5000ms
  - waiting for getByTestId('event-card').first().filter({ has: locator('h3') })
    14 × locator resolved to <article id="event-card" data-testid="event-card" class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">…</article>
       - unexpected value "ConferenceFeaturedWorld Tech SummitSat, 18 AprHyderabad, Hitech city, Hyderabad$1,5008 seats left!Book Now"

```

```yaml
- article:
  - img "World Tech Summit"
  - text: Conference Featured
  - link "World Tech Summit":
    - /url: /events/283
    - heading "World Tech Summit" [level=3]
  - img
  - text: Sat, 18 Apr
  - img
  - text: Hyderabad, Hitech city, Hyderabad
  - paragraph: $1,500
  - text: 8 seats left!
  - link "Book Now":
    - /url: /events/283
```

# Test source

```ts
  1  | import { test, expect } from '../../src/fixtures/ui-fixture';
  2  | 
  3  | test.only('Verify Events page search and filter works as expected', async ({ homePage, eventsPage }) => {
  4  |     await homePage.browseEventsButton.click();
  5  |     await expect(eventsPage.searchInput).toBeVisible();
  6  |     await eventsPage.searchInput.fill('World');
  7  |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Conference' });
  8  |     await eventsPage.eventCityDropdown.selectOption({ value: 'Hyderabad' });
  9  |     await eventsPage.page.pause();
  10 |     await eventsPage.page.waitForLoadState("domcontentloaded");
  11 |     await expect((await eventsPage.getEventCard())[0]).toBeVisible();
  12 | 
  13 |     await expect((await eventsPage.getEventCard()).length).toBeGreaterThan(0);
  14 |     const eventCards = await eventsPage.getEventCard();
> 15 |     await expect(eventCards[0].filter({ has: eventsPage.page.locator('h3') })).toHaveText('World Tech Summit');
     |                                                                                ^ Error: expect(locator).toHaveText(expected) failed
  16 |     await expect(eventCards[0].filter({ has: eventsPage.page.locator('p') })).toContainText('$');
  17 |     await eventCards[0].filter({ has: eventsPage.bookNowButton }).click();
  18 | 
  19 |     //validate the url
  20 |     await expect(eventsPage.page).toHaveURL(/events\?search\=world\&category\=Conference\&city\=Hyderabad/);
  21 | 
  22 |     await eventsPage.clearButton.click();
  23 |     const allEventCards = await eventsPage.getEventCard();
  24 |     expect(allEventCards.length).toBeGreaterThan(3);
  25 | 
  26 |     for (const card of allEventCards) {
  27 |         await expect(card.filter({ has: eventsPage.page.locator('h3') })).not.toBeNull();
  28 |     }
  29 | 
  30 |     const firstEventCardTitle = await allEventCards[0].filter({ has: eventsPage.page.locator('h3') }).textContent();
  31 |     const lastEventCardTitle = await allEventCards[allEventCards.length - 1].filter({ has: eventsPage.page.locator('h3') }).textContent();
  32 | 
  33 |     await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);
  34 | 
  35 | 
  36 | });
```