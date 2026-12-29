# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/homepage.spec.ts >> Verify /GET events api can be intercepted and send back mocked response
- Location: tests/ui-tests/homepage.spec.ts:10:6

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/4$/
Received string:  "https://eventhub.rahulshettyacademy.com/events/283"

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    6 × locator resolved to <html lang="en" class="scroll-smooth">…</html>
      - unexpected value "https://eventhub.rahulshettyacademy.com/events?category=Conference"
    2 × locator resolved to <html lang="en" class="scroll-smooth">…</html>
      - unexpected value "https://eventhub.rahulshettyacademy.com/events/283"
  - Target page, context or browser has been closed

```

```yaml
- navigation:
  - link "EventHub":
    - /url: /
    - img
    - text: EventHub
  - link "Home":
    - /url: /
  - link "Events":
    - /url: /events
  - link "My Bookings":
    - /url: /bookings
  - link "API Docs":
    - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - button "Admin":
    - text: Admin
    - img
  - text: danidominic@gmail.com
  - button "Logout"
- main:
  - status "Loading"
- contentinfo:
  - heading "Rahul Shetty Academy" [level=3]
  - paragraph: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
  - heading "Popular Courses" [level=3]
  - list:
    - listitem:
      - link "Selenium WebDriver with Java":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Playwright with JavaScript":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "RestAssured API Testing":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Cypress End-to-End Testing":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Appium Mobile Testing":
        - /url: https://rahulshettyacademy.com
  - heading "QA Job Hiring Platform" [level=3]
  - paragraph: Get hired faster — take skill assessments trusted by top QA employers worldwide.
  - link "techsmarthire.com →":
    - /url: https://techsmarthire.com
  - heading "EventHub Practice App" [level=3]
  - list:
    - listitem:
      - link "Browse Events":
        - /url: /events
    - listitem:
      - link "My Bookings":
        - /url: /bookings
    - listitem:
      - link "Manage Events":
        - /url: /admin/events
    - listitem:
      - link "API Documentation":
        - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - paragraph: © 2026 Rahul Shetty Academy. All rights reserved.
  - link "rahulshettyacademy.com →":
    - /url: https://rahulshettyacademy.com
  - link "techsmarthire.com →":
    - /url: https://techsmarthire.com
- alert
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
  10 | test.only('Verify /GET events api can be intercepted and send back mocked response', async ({ homePage, eventsPage, bookEventPage }) => {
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
  28 |         const card = eventCards.filter({ hasText: event.title });
  29 | 
  30 |         // Validate price and available seats
  31 |         const formattedPrice = Number(event.price).toLocaleString("en-US");
  32 |         await expect(card).toContainText(String(formattedPrice));
  33 |         await expect(card).toContainText(String(event.availableSeats));
  34 | 
  35 |     }
  36 | 
  37 |     await eventsPage.eventCityDropdown.selectOption('Hyderabad');
  38 |     await eventsPage.eventTypeDropdown.selectOption('Conference');
  39 |     await eventsPage.page.pause();
  40 |     await eventsPage.bookNowButton.click();
> 41 |     await expect(bookEventPage.page).toHaveURL(/\/4$/);
     |                                      ^ Error: expect(page).toHaveURL(expected) failed
  42 | 
  43 |     await expect(bookEventPage.ticketCount).toHaveText('1');
  44 |     await bookEventPage.ticketIncrement.click();
  45 |     await expect(bookEventPage.ticketCount).toHaveText('2');
  46 |     await expect(bookEventPage.totalCost).toContainText(String(2 * 2000));
  47 | 
  48 | });
```