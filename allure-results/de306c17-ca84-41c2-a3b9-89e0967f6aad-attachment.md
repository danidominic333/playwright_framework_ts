# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/eventpage.spec.ts >> Verify Events page search and filter works as expected
- Location: tests/ui-tests/eventpage.spec.ts:3:6

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /events\?search\=world\&category\=Conference\&city\=Hyderabad/
Received string:  "https://eventhub.rahulshettyacademy.com/events/283"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" class="scroll-smooth">…</html>
       - unexpected value "https://eventhub.rahulshettyacademy.com/events/283"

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
    - text: / World Tech Summit
  - img "World Tech Summit"
  - text: Conference Featured
  - heading "World Tech Summit" [level=1]
  - img
  - text: This is a featured event — always available for practice 📅
  - paragraph: Date
  - paragraph: Saturday, 18 April
  - text: 🕐
  - paragraph: Time
  - paragraph: 02:00 am
  - text: 📍
  - paragraph: Venue
  - paragraph: Hyderabad, Hitech city
  - text: 🌆
  - paragraph: City
  - paragraph: Hyderabad
  - text: 🎫
  - paragraph: Available
  - paragraph: 8 / 500 seats
  - text: 💰
  - paragraph: Price per ticket
  - paragraph: $1,500
  - heading "About this event" [level=2]
  - paragraph: A premier technology conference bringing together 500+ industry leaders, startup founders, and engineers for two days of keynotes, workshops, and networking. Topics include AI/ML, cloud infrastructure, DevSecOps, and the future of the Indian tech ecosystem.
  - heading "Book Tickets" [level=2]
  - text: $1,500
  - paragraph: per ticket
  - text: Tickets
  - button "−" [disabled]
  - text: "1"
  - button "+"
  - text: (max 8) Full Name*
  - textbox "Full Name*" [required]:
    - /placeholder: Your full name
  - text: Email*
  - textbox "Email*" [required]:
    - /placeholder: you@email.com
  - text: Phone Number*
  - textbox "Phone Number*" [required]:
    - /placeholder: +91 98765 43210
  - text: $1,500 × 1 ticket $1,500 Total $1,500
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
  2  | 
  3  | test.only('Verify Events page search and filter works as expected', async ({ homePage, eventsPage }) => {
  4  |     await homePage.browseEventsButton.click();
  5  |     await expect(eventsPage.searchInput).toBeVisible();
  6  |     await eventsPage.searchInput.fill('World');
  7  |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Conference' });
  8  |     await eventsPage.eventCityDropdown.selectOption({ value: 'Hyderabad' });
  9  |     await expect(eventsPage.eventCards).toHaveCount(1);
  10 |     await eventsPage.page.pause();
  11 |     const eventCards = await eventsPage.getEventCard();
  12 |     await expect(eventCards[0].getByRole('heading')).toHaveText('World Tech Summit');
  13 |     await expect(eventCards[0].locator('p')).toContainText('$');
  14 |     await eventCards[0].locator(eventsPage.bookNowButton).click();
  15 | 
  16 |     //validate the url
> 17 |     await expect(eventsPage.page).toHaveURL(/events\?search\=world\&category\=Conference\&city\=Hyderabad/);
     |                                   ^ Error: expect(page).toHaveURL(expected) failed
  18 | 
  19 |     await eventsPage.clearButton.click();
  20 |     const allEventCards = await eventsPage.getEventCard();
  21 |     expect(allEventCards.length).toBeGreaterThan(3);
  22 | 
  23 |     for (const card of allEventCards) {
  24 |         await expect(card.filter({ has: eventsPage.page.locator('h3') })).not.toBeNull();
  25 |     }
  26 | 
  27 |     const firstEventCardTitle = await allEventCards[0].filter({ has: eventsPage.page.locator('h3') }).textContent();
  28 |     const lastEventCardTitle = await allEventCards[allEventCards.length - 1].filter({ has: eventsPage.page.locator('h3') }).textContent();
  29 | 
  30 |     await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);
  31 | 
  32 | 
  33 | });
```