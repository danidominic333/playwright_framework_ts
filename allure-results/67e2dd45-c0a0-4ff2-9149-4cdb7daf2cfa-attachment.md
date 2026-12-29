# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/homepage.spec.ts >> Verify /GET events api can be intercepted and send back mocked response
- Location: tests/ui-tests/homepage.spec.ts:11:6

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByRole('heading').first()
Expected: "Test Conference in Hyderabad"
Received: ""

Call log:
  - Expect "toHaveText" getByRole('heading').first() with timeout 5000ms
  - waiting for getByRole('heading').first()
    12 × locator resolved to <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"></h1>
       - unexpected value ""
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
  - navigation:
    - link "Events":
      - /url: /events
    - text: /
  - img
  - heading [level=1]
  - text: 📅
  - paragraph: Date
  - paragraph: Invalid Date
  - text: 🕐
  - paragraph: Time
  - paragraph: Invalid Date
  - text: 📍
  - paragraph: Venue
  - paragraph
  - text: 🌆
  - paragraph: City
  - paragraph
  - text: 🎫
  - paragraph: Available
  - paragraph: undefined / undefined seats
  - text: 💰
  - paragraph: Price per ticket
  - paragraph: $NaN
  - heading "Book Tickets" [level=2]
  - text: $NaN
  - paragraph: per ticket
  - text: Tickets
  - button "−" [disabled]
  - text: "1"
  - button "+"
  - text: (max NaN) Full Name*
  - textbox "Full Name*" [required]:
    - /placeholder: Your full name
  - text: Email*
  - textbox "Email*" [required]:
    - /placeholder: you@email.com
  - text: Phone Number*
  - textbox "Phone Number*" [required]:
    - /placeholder: +91 98765 43210
  - text: $NaN × 1 ticket $NaN Total $NaN
  - button "Confirm Booking"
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
  4  | import filteredEventData from '../../src/data/api-data/filteredEvent-mock.json'
  5  | 
  6  | const mockDataPath = path.join(__dirname, '../../src/data/api-data/events-mock.json');
  7  | const mockData = readFileSync(mockDataPath, 'utf-8');
  8  | const mockDataJson = JSON.parse(mockData);
  9  | 
  10 | 
  11 | test.only('Verify /GET events api can be intercepted and send back mocked response', async ({ homePage, eventsPage, bookEventPage }) => {
  12 | 
  13 |     homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12', async route => {
  14 |         const response = await route.fetch();
  15 |         await route.fulfill({ response, json: mockDataJson })
  16 |     });
  17 | 
  18 |     homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events?category=Conference&city=Hyderabad&page=1&limit=12', async route => {
  19 |         const response = await route.fetch();
  20 |         await route.fulfill({ response, json: filteredEventData })
  21 |     });
  22 |     homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events/4', async route => {
  23 |         const formattedJson = {
  24 |             "success": true,
  25 |             "data": filteredEventData.data,
  26 |         }
  27 |         await route.fulfill({
  28 |             status: 200,
  29 |             contentType: 'application/json', json: formattedJson
  30 |         })
  31 |     });
  32 | 
  33 |     await homePage.browseEventsButton.click();
  34 |     await expect(eventsPage.searchInput).toBeVisible();
  35 |     await eventsPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12');
  36 |     await expect(eventsPage.eventCards).toHaveCount(4);
  37 |     for (const title of await eventsPage.eventCardTitles.all()) {
  38 |         await expect(title).not.toHaveText('World Tech Summit');
  39 |     }
  40 | 
  41 |     const eventCards = eventsPage.eventCards;
  42 |     for (const event of mockDataJson.data) {
  43 |         // Scope to the specific card containing this event's unique title
  44 |         const card = eventCards.filter({ hasText: event.title });
  45 | 
  46 |         // Validate price and available seats
  47 |         const formattedPrice = Number(event.price).toLocaleString("en-US");
  48 |         await expect(card).toContainText(String(formattedPrice));
  49 |         await expect(card).toContainText(String(event.availableSeats));
  50 | 
  51 |     }
  52 | 
  53 |     await eventsPage.page.pause();
  54 |     await eventsPage.eventCityDropdown.selectOption('Hyderabad');
  55 |     await eventsPage.eventTypeDropdown.selectOption('Conference');
  56 |     await eventsPage.bookNowButton.click();
  57 |     await bookEventPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/events/4');
  58 |     await expect(bookEventPage.page).toHaveURL(/\/4$/);
  59 | 
  60 | 
  61 | 
> 62 |     await expect(bookEventPage.eventTitle.first()).toHaveText('Test Conference in Hyderabad');
     |                                                    ^ Error: expect(locator).toHaveText(expected) failed
  63 |     await expect(bookEventPage.ticketCount).toHaveText('1');
  64 |     await bookEventPage.ticketIncrement.click();
  65 |     await expect(bookEventPage.ticketCount).toHaveText('2');
  66 |     await expect(bookEventPage.totalCost).toContainText(String(2 * 2000));
  67 | 
  68 | });
```