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

Locator: getByRole('heading')
Expected: "World Tech Summit"
Error: strict mode violation: getByRole('heading') resolved to 7 elements:
    1) <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">World Tech Summit</h1> aka getByRole('heading', { name: 'World Tech Summit' })
    2) <h2 class="text-lg font-semibold text-gray-900 mb-2">About this event</h2> aka getByRole('heading', { name: 'About this event' })
    3) <h2 class="text-lg font-bold text-gray-900">Book Tickets</h2> aka getByRole('heading', { name: 'Book Tickets' })
    4) <h3 class="text-white font-bold text-sm mb-3">Rahul Shetty Academy</h3> aka getByRole('heading', { name: 'Rahul Shetty Academy' })
    5) <h3 class="text-white font-bold text-sm mb-3">Popular Courses</h3> aka getByRole('heading', { name: 'Popular Courses' })
    6) <h3 class="text-white font-bold text-sm mb-3">QA Job Hiring Platform</h3> aka getByRole('heading', { name: 'QA Job Hiring Platform' })
    7) <h3 class="text-white font-bold text-sm mb-3">EventHub Practice App</h3> aka getByRole('heading', { name: 'EventHub Practice App' })

Call log:
  - Expect "toHaveText" getByRole('heading') with timeout 5000ms
  - waiting for getByRole('heading')

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e4]:
      - link "EventHub" [ref=f1e5] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e10]:
        - link "Home" [ref=f1e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=f1e12] [cursor=pointer]:
          - /url: /events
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
      - navigation [ref=f1e24]:
        - link "Events" [ref=f1e25] [cursor=pointer]:
          - /url: /events
        - generic [ref=f1e26]: /
        - generic [ref=f1e27]: World Tech Summit
      - generic [ref=f1e28]:
        - generic [ref=f1e29]:
          - img "World Tech Summit" [ref=f1e31]
          - generic [ref=f1e32]:
            - generic [ref=f1e33]:
              - generic [ref=f1e34]: Conference
              - generic [ref=f1e35]: Featured
            - heading "World Tech Summit" [level=1] [ref=f1e36]
            - generic [ref=f1e37]: This is a featured event — always available for practice
            - generic [ref=f1e40]:
              - generic [ref=f1e41]:
                - generic [ref=f1e42]: 📅
                - generic [ref=f1e43]:
                  - paragraph [ref=f1e44]: Date
                  - paragraph [ref=f1e45]: Saturday, 18 April
              - generic [ref=f1e46]:
                - generic [ref=f1e47]: 🕐
                - generic [ref=f1e48]:
                  - paragraph [ref=f1e49]: Time
                  - paragraph [ref=f1e50]: 02:00 am
              - generic [ref=f1e51]:
                - generic [ref=f1e52]: 📍
                - generic [ref=f1e53]:
                  - paragraph [ref=f1e54]: Venue
                  - paragraph [ref=f1e55]: Hyderabad, Hitech city
              - generic [ref=f1e56]:
                - generic [ref=f1e57]: 🌆
                - generic [ref=f1e58]:
                  - paragraph [ref=f1e59]: City
                  - paragraph [ref=f1e60]: Hyderabad
              - generic [ref=f1e61]:
                - generic [ref=f1e62]: 🎫
                - generic [ref=f1e63]:
                  - paragraph [ref=f1e64]: Available
                  - paragraph [ref=f1e65]: 8 / 500 seats
              - generic [ref=f1e66]:
                - generic [ref=f1e67]: 💰
                - generic [ref=f1e68]:
                  - paragraph [ref=f1e69]: Price per ticket
                  - paragraph [ref=f1e70]: $1,500
            - generic [ref=f1e71]:
              - heading "About this event" [level=2] [ref=f1e72]
              - paragraph [ref=f1e73]: A premier technology conference bringing together 500+ industry leaders, startup founders, and engineers for two days of keynotes, workshops, and networking. Topics include AI/ML, cloud infrastructure, DevSecOps, and the future of the Indian tech ecosystem.
        - generic [ref=f1e75]:
          - generic [ref=f1e76]:
            - heading "Book Tickets" [level=2] [ref=f1e77]
            - generic [ref=f1e78]: $1,500
          - paragraph [ref=f1e79]: per ticket
          - generic [ref=f1e80]:
            - generic [ref=f1e81]:
              - generic [ref=f1e82]: Tickets
              - generic [ref=f1e83]:
                - button "−" [disabled] [ref=f1e84]
                - generic [ref=f1e85]: "1"
                - button "+" [ref=f1e86] [cursor=pointer]
                - generic [ref=f1e87]: (max 8)
            - generic [ref=f1e88]:
              - generic [ref=f1e89]: Full Name*
              - textbox "Full Name*" [required] [ref=f1e90]:
                - /placeholder: Your full name
            - generic [ref=f1e91]:
              - generic [ref=f1e92]: Email*
              - textbox "Email*" [required] [ref=f1e93]:
                - /placeholder: you@email.com
            - generic [ref=f1e94]:
              - generic [ref=f1e95]: Phone Number*
              - textbox "Phone Number*" [required] [ref=f1e96]:
                - /placeholder: +91 98765 43210
            - generic [ref=f1e97]:
              - generic [ref=f1e98]:
                - generic [ref=f1e99]: $1,500 × 1 ticket
                - generic [ref=f1e100]: $1,500
              - generic [ref=f1e101]:
                - generic [ref=f1e102]: Total
                - generic [ref=f1e103]: $1,500
            - button "Confirm Booking" [ref=f1e104] [cursor=pointer]
  - contentinfo [ref=f1e105]:
    - generic [ref=f1e106]:
      - generic [ref=f1e107]:
        - generic [ref=f1e108]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e109]
          - paragraph [ref=f1e110]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e111]:
          - heading "Popular Courses" [level=3] [ref=f1e112]
          - list [ref=f1e113]:
            - listitem [ref=f1e114]:
              - link "Selenium WebDriver with Java" [ref=f1e115] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e116]:
              - link "Playwright with JavaScript" [ref=f1e117] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e118]:
              - link "RestAssured API Testing" [ref=f1e119] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e120]:
              - link "Cypress End-to-End Testing" [ref=f1e121] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e122]:
              - link "Appium Mobile Testing" [ref=f1e123] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e124]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e125]
          - paragraph [ref=f1e126]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e127] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e128]:
          - heading "EventHub Practice App" [level=3] [ref=f1e129]
          - list [ref=f1e130]:
            - listitem [ref=f1e131]:
              - link "Browse Events" [ref=f1e132] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e133]:
              - link "My Bookings" [ref=f1e134] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e135]:
              - link "Manage Events" [ref=f1e136] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e137]:
              - link "API Documentation" [ref=f1e138] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e139]:
        - paragraph [ref=f1e140]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e141]:
          - link "rahulshettyacademy.com →" [ref=f1e142] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e143] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e144]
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
> 22 |     await expect(bookEventPage.eventTitle).toHaveText('World Tech Summit');
     |                                            ^ Error: expect(locator).toHaveText(expected) failed
  23 |     await expect(bookEventPage.eventLocation).toContainText('Hyderabad');
  24 |     await expect(bookEventPage.eventPrice).toHaveText(`$${ticketPrice}`);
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