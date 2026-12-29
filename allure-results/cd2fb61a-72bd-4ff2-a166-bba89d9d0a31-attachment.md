# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/eventpage.spec.ts >> Verify Events page search and filter works as expected
- Location: tests/ui-tests/eventpage.spec.ts:3:6

# Error details

```
Error: locator.click: Error: strict mode violation: getByText('Browse Events') resolved to 2 elements:
    1) <span class="inline-flex items-center justify-center px-6 py-2.5 text-base font-semibold rounded-lg bg-white text-indigo-700 hover:bg-indigo-50 transition-colors w-full sm:w-auto">Browse Events →</span> aka getByRole('link', { name: 'Browse Events →' })
    2) <a href="/events" class="hover:text-white transition-colors">Browse Events</a> aka getByRole('link', { name: 'Browse Events', exact: true })

Call log:
  - waiting for getByText('Browse Events')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: ""
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: ""
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "danidominic@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e26]:
        - heading "Discover & Book Amazing Events" [level=1] [ref=e27]: Discover & BookAmazing Events
        - paragraph [ref=e28]: From tech conferences to live concerts, sports events to cultural festivals — find experiences that inspire you.
        - generic [ref=e29]:
          - link "Browse Events →" [ref=e30] [cursor=pointer]:
            - /url: events
          - link [ref=e32] [cursor=pointer]:
            - /url: bookings
            - button "My Bookings" [ref=e33]
      - generic [ref=e35]:
        - generic [ref=e36]:
          - heading "Featured Events" [level=2] [ref=e37]
          - paragraph [ref=e38]: Hand-picked upcoming events just for you
        - link "View all →" [ref=e39] [cursor=pointer]:
          - /url: events
      - generic [ref=e96]:
        - heading "Ready to experience something new?" [level=2] [ref=e97]
        - paragraph [ref=e98]: Browse thousands of events across India. Book tickets in seconds.
        - link [ref=e99] [cursor=pointer]:
          - /url: events
          - button "Explore All Events" [ref=e100]
  - contentinfo [ref=e101]:
    - generic [ref=e102]:
      - generic [ref=e103]:
        - generic [ref=e104]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e105]
          - paragraph [ref=e106]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e107]:
          - heading "Popular Courses" [level=3] [ref=e108]
          - list [ref=e109]:
            - listitem [ref=e110]:
              - link "Selenium WebDriver with Java" [ref=e111] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e112]:
              - link "Playwright with JavaScript" [ref=e113] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e114]:
              - link "RestAssured API Testing" [ref=e115] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e116]:
              - link "Cypress End-to-End Testing" [ref=e117] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e118]:
              - link "Appium Mobile Testing" [ref=e119] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=e120]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e121]
          - paragraph [ref=e122]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e123] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=e124]:
          - heading "EventHub Practice App" [level=3] [ref=e125]
          - list [ref=e126]:
            - listitem [ref=e127]:
              - link "Browse Events" [ref=e128] [cursor=pointer]:
                - /url: events
            - listitem [ref=e129]:
              - link "My Bookings" [ref=e130] [cursor=pointer]:
                - /url: bookings
            - listitem [ref=e131]:
              - link "Manage Events" [ref=e132] [cursor=pointer]:
                - /url: admin/events
            - listitem [ref=e133]:
              - link "API Documentation" [ref=e134] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e135]:
        - paragraph [ref=e136]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e137]:
          - link "rahulshettyacademy.com →" [ref=e138] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=e139] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=e140]
```

# Test source

```ts
  1  | import { test, expect } from '../../src/fixtures/ui-fixture';
  2  | 
  3  | test.only('Verify Events page search and filter works as expected', async ({ homePage, eventsPage }) => {
> 4  |     await homePage.browseEventsButton.click();
     |                                       ^ Error: locator.click: Error: strict mode violation: getByText('Browse Events') resolved to 2 elements:
  5  |     await expect(eventsPage.searchInput).toBeVisible();
  6  |     await eventsPage.searchInput.fill('World');
  7  |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Conference' });
  8  |     await eventsPage.eventCityDropdown.selectOption({ value: 'Hyderabad' });
  9  |     const eventCards = await eventsPage.getEventCard();
  10 |     expect(eventCards.length).toBeGreaterThan(0);
  11 |     await expect(eventCards[0].filter({ has: eventsPage.page.locator('h3') })).toHaveText('World Tech Summit');
  12 |     await expect(eventCards[0].filter({ has: eventsPage.page.locator('p') })).toContainText('$');
  13 |     await eventCards[0].filter({ has: eventsPage.bookNowButton }).click();
  14 | 
  15 |     //validate the url
  16 |     await expect(eventsPage.page).toHaveURL(/events\?search\=world\&category\=Conference\&city\=Hyderabad/);
  17 | 
  18 |     await eventsPage.clearButton.click();
  19 |     const allEventCards = await eventsPage.getEventCard();
  20 |     expect(allEventCards.length).toBeGreaterThan(3);
  21 | 
  22 |     for (const card of allEventCards) {
  23 |         await expect(card.filter({ has: eventsPage.page.locator('h3') })).not.toBeNull();
  24 |     }
  25 | 
  26 |     const firstEventCardTitle = await allEventCards[0].filter({ has: eventsPage.page.locator('h3') }).textContent();
  27 |     const lastEventCardTitle = await allEventCards[allEventCards.length - 1].filter({ has: eventsPage.page.locator('h3') }).textContent();
  28 | 
  29 |     await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);
  30 | 
  31 | 
  32 | });
```