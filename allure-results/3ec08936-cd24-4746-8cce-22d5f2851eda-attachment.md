# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/eventpage.spec.ts >> Verify Events page search and filter works as expected
- Location: tests/ui-tests/eventpage.spec.ts:3:6

# Error details

```
Error: toBeVisible can be only used with Locator object, was called with undefined
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e4]:
      - link "EventHub" [ref=f1e5] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e10]:
        - link "Home" [ref=f1e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=f1e12] [cursor=pointer]:
          - /url: ""
        - link "My Bookings" [ref=f1e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=f1e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=f1e16] [cursor=pointer]
        - generic [ref=f1e19]:
          - generic "danidominic@gmail.com" [ref=f1e20]
          - button "Logout" [ref=f1e21] [cursor=pointer]
  - main [ref=f1e22]:
    - generic [ref=f1e23]:
      - generic [ref=f1e24]:
        - heading "Upcoming Events" [level=1] [ref=f1e25]
        - paragraph [ref=f1e26]: Find your next unforgettable experience
      - generic [ref=f1e28]:
        - textbox "Search events, venues…" [active] [ref=f1e30]: World
        - combobox [ref=f1e32] [cursor=pointer]:
          - option "All Categories"
          - option "🎙 Conference" [selected]
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival"
        - combobox [ref=f1e34] [cursor=pointer]:
          - option "All Cities"
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad" [selected]
          - option "Chennai"
          - option "Pune"
        - button "Clear filters" [ref=f1e35] [cursor=pointer]
      - link [ref=f1e146] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=f1e147]
  - contentinfo [ref=f1e150]:
    - generic [ref=f1e151]:
      - generic [ref=f1e152]:
        - generic [ref=f1e153]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e154]
          - paragraph [ref=f1e155]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e156]:
          - heading "Popular Courses" [level=3] [ref=f1e157]
          - list [ref=f1e158]:
            - listitem [ref=f1e159]:
              - link "Selenium WebDriver with Java" [ref=f1e160] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e161]:
              - link "Playwright with JavaScript" [ref=f1e162] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e163]:
              - link "RestAssured API Testing" [ref=f1e164] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e165]:
              - link "Cypress End-to-End Testing" [ref=f1e166] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e167]:
              - link "Appium Mobile Testing" [ref=f1e168] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e169]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e170]
          - paragraph [ref=f1e171]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e172] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e173]:
          - heading "EventHub Practice App" [level=3] [ref=f1e174]
          - list [ref=f1e175]:
            - listitem [ref=f1e176]:
              - link "Browse Events" [ref=f1e177] [cursor=pointer]:
                - /url: ""
            - listitem [ref=f1e178]:
              - link "My Bookings" [ref=f1e179] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e180]:
              - link "Manage Events" [ref=f1e181] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e182]:
              - link "API Documentation" [ref=f1e183] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e184]:
        - paragraph [ref=f1e185]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e186]:
          - link "rahulshettyacademy.com →" [ref=f1e187] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e188] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e189]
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
  9  |     await eventsPage.page.waitForLoadState("domcontentloaded");
> 10 |     await expect((await eventsPage.getEventCard())[0]).toBeVisible();
     |                                                        ^ Error: toBeVisible can be only used with Locator object, was called with undefined
  11 |     await eventsPage.page.pause();
  12 |     await expect((await eventsPage.getEventCard()).length).toBeGreaterThan(0);
  13 |     const eventCards = await eventsPage.getEventCard();
  14 |     await expect(eventCards[0].filter({ has: eventsPage.page.locator('h3') })).toHaveText('World Tech Summit');
  15 |     await expect(eventCards[0].filter({ has: eventsPage.page.locator('p') })).toContainText('$');
  16 |     await eventCards[0].filter({ has: eventsPage.bookNowButton }).click();
  17 | 
  18 |     //validate the url
  19 |     await expect(eventsPage.page).toHaveURL(/events\?search\=world\&category\=Conference\&city\=Hyderabad/);
  20 | 
  21 |     await eventsPage.clearButton.click();
  22 |     const allEventCards = await eventsPage.getEventCard();
  23 |     expect(allEventCards.length).toBeGreaterThan(3);
  24 | 
  25 |     for (const card of allEventCards) {
  26 |         await expect(card.filter({ has: eventsPage.page.locator('h3') })).not.toBeNull();
  27 |     }
  28 | 
  29 |     const firstEventCardTitle = await allEventCards[0].filter({ has: eventsPage.page.locator('h3') }).textContent();
  30 |     const lastEventCardTitle = await allEventCards[allEventCards.length - 1].filter({ has: eventsPage.page.locator('h3') }).textContent();
  31 | 
  32 |     await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);
  33 | 
  34 | 
  35 | });
```