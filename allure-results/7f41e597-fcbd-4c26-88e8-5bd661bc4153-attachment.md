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

Locator: getByTestId('event-card').filter({ has: locator('a>h3').filter({ hasText: 'Street Food Festival' }) }).locator(locator('div:has(+ button#book-now-btn)>p'))
Expected substring: "100"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByTestId('event-card').filter({ has: locator('a>h3').filter({ hasText: 'Street Food Festival' }) }).locator(locator('div:has(+ button#book-now-btn)>p')) with timeout 5000ms
  - waiting for getByTestId('event-card').filter({ has: locator('a>h3').filter({ hasText: 'Street Food Festival' }) }).locator(locator('div:has(+ button#book-now-btn)>p'))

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
  - heading "Upcoming Events" [level=1]
  - paragraph: Find your next unforgettable experience
  - textbox "Search events, venues…"
  - combobox:
    - option "All Categories" [selected]
    - option "🎙 Conference"
    - option "🎵 Concert"
    - option "⚽ Sports"
    - option "🛠 Workshop"
    - option "🎉 Festival"
  - combobox:
    - option "All Cities" [selected]
    - option "Mumbai"
    - option "Bangalore"
    - option "Delhi"
    - option "Hyderabad"
    - option "Chennai"
    - option "Pune"
  - article:
    - img "Street Food Festival"
    - text: Festival Featured
    - link "Street Food Festival":
      - /url: /events/1
      - heading "Street Food Festival" [level=3]
    - img
    - text: Tue, 20 Oct
    - img
    - text: Pragati Maidan Exhibition Grounds, Delhi
    - paragraph: $100
    - text: 450 seats available
    - link "Book Now":
      - /url: /events/1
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
  - article:
    - img "Christmas Workshop"
    - text: Conference Featured
    - link "Christmas Workshop":
      - /url: /events/3
      - heading "Christmas Workshop" [level=3]
    - img
    - text: Sat, 18 Apr
    - img
    - text: Bangalore, TownHall, Bangalore
    - paragraph: $1,500
    - text: 25 seats available
    - link "Book Now":
      - /url: /events/3
  - article:
    - img "Test Conference in Hyderabad"
    - text: Conference Featured
    - link "Test Conference in Hyderabad":
      - /url: /events/4
      - heading "Test Conference in Hyderabad" [level=3]
    - img
    - text: Sat, 18 Apr
    - img
    - text: Hyderabad, Hitech city, Hyderabad
    - paragraph: $2,000
    - text: 130 seats available
    - link "Book Now":
      - /url: /events/4
  - link "Add New Event":
    - /url: /admin/events
    - button "Add New Event":
      - img
      - text: Add New Event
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
  29 |         const card = eventCards.filter({
  30 |             has: eventTitle.filter({ hasText: event.title })
  31 |         });
  32 | 
  33 |         // Validate text fields (title, category, venue/city, description)
  34 |         await expect(card.locator(eventsPage.eventCardTitles)).toContainText(event.title);
  35 | 
  36 |         // Validate price and available seats
> 37 |         await expect(card.locator(eventsPage.eventPrice)).toContainText(String(event.price));
     |                                                           ^ Error: expect(locator).toContainText(expected) failed
  38 |         await expect(card.locator(eventsPage.eventCardSeatsLeft)).toContainText(String(event.availableSeats));
  39 | 
  40 |     }
  41 | 
  42 | });
```