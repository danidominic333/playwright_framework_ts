# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/homepage.spec.ts >> Verify /GET events api can be intercepted and send back mocked response
- Location: tests/ui-tests/homepage.spec.ts:10:6

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('event-card').filter({ hasText: 'Bollywood Blast' })
Expected substring: "1000"
Received string:    "ConcertFeaturedBollywood BlastSat, 11 JulDome, NSCI SVP Stadium, Worli, Mumbai$1,00048 seats availableBook Now"
Timeout: 5000ms

Call log:
  - Expect "toContainText" getByTestId('event-card').filter({ hasText: 'Bollywood Blast' }) with timeout 5000ms
  - waiting for getByTestId('event-card').filter({ hasText: 'Bollywood Blast' })
    14 × locator resolved to <article id="event-card" data-testid="event-card" class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">…</article>
       - unexpected value "ConcertFeaturedBollywood BlastSat, 11 JulDome, NSCI SVP Stadium, Worli, Mumbai$1,00048 seats availableBook Now"

```

```yaml
- article:
  - img "Bollywood Blast"
  - text: Concert Featured
  - link "Bollywood Blast":
    - /url: /events/2
    - heading "Bollywood Blast" [level=3]
  - img
  - text: Sat, 11 Jul
  - img
  - text: Dome, NSCI SVP Stadium, Worli, Mumbai
  - paragraph: $1,000
  - text: 48 seats available
  - link "Book Now":
    - /url: /events/2
```

# Test source

```ts
  1  | import { test, expect } from '../../src/fixtures/ui-fixture';
  2  | import * as path from 'path';
  3  | import { readFileSync } from 'fs';
  4  | 
  5  | const mockDataPath = path.join(__dirname, '../../src/data/api-data/events-mock.json');
  6  | const mockData = readFileSync(mockDataPath, 'utf-8');
  7  | const mockDataJson = JSON.parse(mockData);
  8  | 
  9  | 
  10 | test.only('Verify /GET events api can be intercepted and send back mocked response', async ({ homePage, eventsPage }) => {
  11 | 
  12 |     homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12', async route => {
  13 |         const response = await route.fetch();
  14 |         await route.fulfill({ response, json: mockDataJson })
  15 |     });
  16 | 
  17 |     await homePage.browseEventsButton.click();
  18 |     await expect(eventsPage.searchInput).toBeVisible();
  19 |     await eventsPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12');
  20 |     await expect(eventsPage.eventCards).toHaveCount(4);
  21 |     for (const title of await eventsPage.eventCardTitles.all()) {
  22 |         await expect(title).not.toHaveText('World Tech Summit');
  23 |     }
  24 | 
  25 |     const eventCards = eventsPage.eventCards;
  26 |     for (const event of mockDataJson.data) {
  27 |         // Scope to the specific card containing this event's unique title
  28 |         const eventTitle = eventsPage.eventCardTitles;
  29 |         const card = eventCards.filter({ hasText: event.title });
  30 | 
  31 |         // Validate price and available seats
> 32 |         await expect(card).toContainText(String(event.price));
     |                            ^ Error: expect(locator).toContainText(expected) failed
  33 |         await expect(card).toContainText(String(event.availableSeats));
  34 | 
  35 |     }
  36 | 
  37 | });
```