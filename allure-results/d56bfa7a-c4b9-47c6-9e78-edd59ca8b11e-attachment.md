# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/eventpage.spec.ts >> Verify Events page search and filter works as expected
- Location: tests/ui-tests/eventpage.spec.ts:3:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 3
Received: 1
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
        - textbox "Search events, venues…" [ref=f1e30]
        - combobox [ref=f1e32] [cursor=pointer]:
          - option "All Categories" [selected]
          - option "🎙 Conference"
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival"
        - combobox [ref=f1e34] [cursor=pointer]:
          - option "All Cities" [selected]
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad"
          - option "Chennai"
          - option "Pune"
      - generic [ref=f1e35]:
        - article [ref=f1e36]:
          - generic [ref=f1e37]:
            - img "Dilli Diwali Mela" [ref=f1e38]
            - generic [ref=f1e39]: Festival
            - generic [ref=f1e41]: Featured
          - generic [ref=f1e42]:
            - link [ref=f1e43] [cursor=pointer]:
              - /url: /events/285
              - heading "Dilli Diwali Mela" [level=3] [ref=f1e44]
            - generic [ref=f1e45]:
              - generic [ref=f1e46]: Tue, 20 Oct
              - generic [ref=f1e50]: Pragati Maidan Exhibition Grounds, Delhi
            - generic [ref=f1e54]:
              - generic [ref=f1e55]:
                - paragraph [ref=f1e56]: $300
                - generic [ref=f1e57]: 8 seats left!
              - link "Book Now" [ref=f1e58] [cursor=pointer]:
                - /url: /events/285
        - article [ref=f1e59]:
          - generic [ref=f1e60]:
            - img "Hollywood Monsoon Night — Los Angeles" [ref=f1e61]
            - generic [ref=f1e62]: Concert
            - generic [ref=f1e64]: Featured
          - generic [ref=f1e65]:
            - link [ref=f1e66] [cursor=pointer]:
              - /url: /events/284
              - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=f1e67]
            - generic [ref=f1e68]:
              - generic [ref=f1e69]: Sat, 11 Jul
              - generic [ref=f1e73]: Dome, NSCI SVP Stadium, Worli, Los Angeles
            - generic [ref=f1e77]:
              - generic [ref=f1e78]:
                - paragraph [ref=f1e79]: $2,500
                - generic [ref=f1e80]: 650 seats available
              - link "Book Now" [ref=f1e81] [cursor=pointer]:
                - /url: /events/284
        - article [ref=f1e82]:
          - generic [ref=f1e83]:
            - img "World Tech Summit" [ref=f1e84]
            - generic [ref=f1e85]: Conference
            - generic [ref=f1e87]: Featured
          - generic [ref=f1e88]:
            - link [ref=f1e89] [cursor=pointer]:
              - /url: /events/283
              - heading "World Tech Summit" [level=3] [ref=f1e90]
            - generic [ref=f1e91]:
              - generic [ref=f1e92]: Sat, 18 Apr
              - generic [ref=f1e96]: Hyderabad, Hitech city, Hyderabad
            - generic [ref=f1e100]:
              - generic [ref=f1e101]:
                - paragraph [ref=f1e102]: $1,500
                - generic [ref=f1e103]: 8 seats left!
              - link "Book Now" [ref=f1e104] [cursor=pointer]:
                - /url: /events/283
      - link [ref=f1e106] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=f1e107]
  - contentinfo [ref=f1e110]:
    - generic [ref=f1e111]:
      - generic [ref=f1e112]:
        - generic [ref=f1e113]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e114]
          - paragraph [ref=f1e115]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e116]:
          - heading "Popular Courses" [level=3] [ref=f1e117]
          - list [ref=f1e118]:
            - listitem [ref=f1e119]:
              - link "Selenium WebDriver with Java" [ref=f1e120] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e121]:
              - link "Playwright with JavaScript" [ref=f1e122] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e123]:
              - link "RestAssured API Testing" [ref=f1e124] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e125]:
              - link "Cypress End-to-End Testing" [ref=f1e126] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e127]:
              - link "Appium Mobile Testing" [ref=f1e128] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e129]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e130]
          - paragraph [ref=f1e131]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e132] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e133]:
          - heading "EventHub Practice App" [level=3] [ref=f1e134]
          - list [ref=f1e135]:
            - listitem [ref=f1e136]:
              - link "Browse Events" [ref=f1e137] [cursor=pointer]:
                - /url: ""
            - listitem [ref=f1e138]:
              - link "My Bookings" [ref=f1e139] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e140]:
              - link "Manage Events" [ref=f1e141] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e142]:
              - link "API Documentation" [ref=f1e143] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e144]:
        - paragraph [ref=f1e145]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e146]:
          - link "rahulshettyacademy.com →" [ref=f1e147] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e148] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e149]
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
  10 | 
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
  31 |     await expect(eventsPage.eventTypeDropdown.locator('option:checked')).toHaveText('All Categories');
  32 |     await expect(eventsPage.eventCityDropdown.locator('option:checked')).toHaveText('All Cities');
  33 |     await expect(eventsPage.eventCards.first()).toBeVisible();
  34 |     const allEventCards = await eventsPage.getEventCard();
> 35 |     await expect(allEventCards.length).toBe(3);
     |                                        ^ Error: expect(received).toBe(expected) // Object.is equality
  36 | 
  37 |     for (const card of allEventCards) {
  38 |         await expect(card.getByRole('heading')).not.toBeNull();
  39 |     }
  40 | 
  41 |     const firstEventCardTitle = await allEventCards[0].getByRole('heading').textContent();
  42 |     const lastEventCardTitle = await allEventCards[allEventCards.length - 1].getByRole('heading').textContent();
  43 | 
  44 |     await expect(firstEventCardTitle).not.toEqual(lastEventCardTitle);
  45 | 
  46 | 
  47 | });
```