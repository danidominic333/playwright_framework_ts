# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookingTest.spec.ts >> [1]Validate bookings from book events page using Test User1
- Location: tests/ui-tests/bookingTest.spec.ts:6:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "1"
Received: "2"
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
        - generic [ref=f1e27]: Hollywood Monsoon Night — Los Angeles
      - generic [ref=f1e28]:
        - generic [ref=f1e29]:
          - img "Hollywood Monsoon Night — Los Angeles" [ref=f1e31]
          - generic [ref=f1e32]:
            - generic [ref=f1e33]:
              - generic [ref=f1e34]: Concert
              - generic [ref=f1e35]: Featured
            - heading "Hollywood Monsoon Night — Los Angeles" [level=1] [ref=f1e36]
            - generic [ref=f1e37]: This is a featured event — always available for practice
            - generic [ref=f1e40]:
              - generic [ref=f1e41]:
                - generic [ref=f1e42]: 📅
                - generic [ref=f1e43]:
                  - paragraph [ref=f1e44]: Date
                  - paragraph [ref=f1e45]: Saturday, 11 July
              - generic [ref=f1e46]:
                - generic [ref=f1e47]: 🕐
                - generic [ref=f1e48]:
                  - paragraph [ref=f1e49]: Time
                  - paragraph [ref=f1e50]: 12:00 pm
              - generic [ref=f1e51]:
                - generic [ref=f1e52]: 📍
                - generic [ref=f1e53]:
                  - paragraph [ref=f1e54]: Venue
                  - paragraph [ref=f1e55]: Dome, NSCI SVP Stadium, Worli
              - generic [ref=f1e56]:
                - generic [ref=f1e57]: 🌆
                - generic [ref=f1e58]:
                  - paragraph [ref=f1e59]: City
                  - paragraph [ref=f1e60]: Los Angeles
              - generic [ref=f1e61]:
                - generic [ref=f1e62]: 🎫
                - generic [ref=f1e63]:
                  - paragraph [ref=f1e64]: Available
                  - paragraph [ref=f1e65]: 57 / 3000 seats
              - generic [ref=f1e66]:
                - generic [ref=f1e67]: 💰
                - generic [ref=f1e68]:
                  - paragraph [ref=f1e69]: Price per ticket
                  - paragraph [ref=f1e70]: $2,500
            - generic [ref=f1e71]:
              - heading "About this event" [level=2] [ref=f1e72]
              - paragraph [ref=f1e73]: An unforgettable evening of live music performed by A-list playback singers under the open Mumbai sky. Featuring chart-toppers from the last three decades with a stunning light show and pyrotechnics.
        - generic [ref=f1e75]:
          - generic [ref=f1e76]:
            - heading "Book Tickets" [level=2] [ref=f1e77]
            - generic [ref=f1e78]: $2,500
          - paragraph [ref=f1e79]: per ticket
          - generic [ref=f1e80]:
            - heading "Booking Confirmed! 🎉" [level=3] [ref=f1e84]
            - paragraph [ref=f1e85]: Your tickets are reserved.
            - generic [ref=f1e86]:
              - generic [ref=f1e87]:
                - generic [ref=f1e88]: Booking Ref
                - generic [ref=f1e89]: H-K7VFN5
              - generic [ref=f1e90]:
                - generic [ref=f1e91]: Customer
                - generic [ref=f1e92]: Test User1
              - generic [ref=f1e93]:
                - generic [ref=f1e94]: Tickets
                - generic [ref=f1e95]: "2"
              - generic [ref=f1e96]:
                - generic [ref=f1e97]: Total
                - generic [ref=f1e98]: $5,000
            - generic [ref=f1e99]:
              - link [ref=f1e100] [cursor=pointer]:
                - /url: /bookings
                - button "View My Bookings" [ref=f1e101]
              - link [ref=f1e102] [cursor=pointer]:
                - /url: /events
                - button "Browse More Events" [ref=f1e103]
  - contentinfo [ref=f1e104]:
    - generic [ref=f1e105]:
      - generic [ref=f1e106]:
        - generic [ref=f1e107]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e108]
          - paragraph [ref=f1e109]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e110]:
          - heading "Popular Courses" [level=3] [ref=f1e111]
          - list [ref=f1e112]:
            - listitem [ref=f1e113]:
              - link "Selenium WebDriver with Java" [ref=f1e114] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e115]:
              - link "Playwright with JavaScript" [ref=f1e116] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e117]:
              - link "RestAssured API Testing" [ref=f1e118] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e119]:
              - link "Cypress End-to-End Testing" [ref=f1e120] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e121]:
              - link "Appium Mobile Testing" [ref=f1e122] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e123]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e124]
          - paragraph [ref=f1e125]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e126] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e127]:
          - heading "EventHub Practice App" [level=3] [ref=f1e128]
          - list [ref=f1e129]:
            - listitem [ref=f1e130]:
              - link "Browse Events" [ref=f1e131] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e132]:
              - link "My Bookings" [ref=f1e133] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e134]:
              - link "Manage Events" [ref=f1e135] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e136]:
              - link "API Documentation" [ref=f1e137] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e138]:
        - paragraph [ref=f1e139]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e140]:
          - link "rahulshettyacademy.com →" [ref=f1e141] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e142] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e143]
```

# Test source

```ts
  1  | import { POManager } from '../../pages/pomanager';
  2  | import { test, expect } from '../../src/fixtures/ui-fixture';
  3  | import bookingTestData from '../../utils/bookingTestData.json';
  4  | 
  5  | for (const [index, data] of bookingTestData.entries()) {
  6  |     test(`[${index + 1}]Validate bookings from book events page using ${data.customer.cName}`, async ({ signedInPage }) => {
  7  |         const pm = new POManager(signedInPage);
  8  |         const loginPage = pm.getLoginPage();
  9  |         const homePage = pm.getHomePage();
  10 |         const bookEventPage = pm.getBookEventPage();
  11 |         const eventsPage = pm.getEventsPage();
  12 |         const myBookingsPage = pm.getMyBookingsPage();
  13 |         const finalBookingPage = pm.getFinalBookingDetailsPage();
  14 |         const sharedComponentPage = pm.getSharedComponentPage();
  15 | 
  16 |         await loginPage.goto("");
  17 |         await homePage.browseEventsButton.click();
  18 |         await expect(eventsPage.searchInput).toBeVisible();
  19 |         await eventsPage.searchInput.fill(data.eventTitle);
  20 |         await eventsPage.eventTypeDropdown.selectOption({ value: data.eventType });
  21 |         await eventsPage.page.waitForLoadState('networkidle');
  22 |         // await eventsPage.eventCityDropdown.selectOption({ value: data.eventCity });
  23 |         await expect(eventsPage.eventCards).toHaveCount(1);
  24 |         await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  25 | 
  26 |         await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
  27 |         await expect(bookEventPage.eventTitle.first()).toContainText(data.eventTitle);
  28 |         await expect(bookEventPage.ticketCount).toHaveText("1");
  29 |         const tickets = Number(data.noOfTickets);
  30 |         for (let n = 0; n < tickets; n++) {
  31 |             await bookEventPage.ticketIncrement.click();
  32 |             await bookEventPage.page.waitForLoadState('domcontentloaded');
  33 |         }
  34 |         await bookEventPage.nameInput.fill(data.customer.cName);
  35 |         await bookEventPage.emailInput.fill(data.customer.cEmail);
  36 |         await bookEventPage.phoneInput.fill(data.customer.cPhone);
  37 | 
  38 |         await bookEventPage.confirmBooking.click();
  39 |         await expect(bookEventPage.bookingConfrimation).toBeVisible();
  40 |         const count = await bookEventPage.ticketsBought.textContent();
> 41 |         await expect(count).toBe(data.noOfTickets);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  42 |         await expect(bookEventPage.bookingRefNumber).toBeVisible();
  43 | 
  44 |         data.referenceNo = (await bookEventPage.bookingRefNumber.textContent())!;
  45 |         data.totalCost = (await bookEventPage.totalCost.textContent())!
  46 | 
  47 |         await bookEventPage.browseMoreEventBtn.click();
  48 |         await expect(eventsPage.searchInput).toBeVisible();
  49 | 
  50 | 
  51 |         await sharedComponentPage.myBookingsTab.click();
  52 |         await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  53 |         await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) })).toBeVisible();
  54 |         const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) });
  55 |         await expect(card1.getByText('confirmed')).toBeVisible();
  56 | 
  57 |         //Clicking on each card and validating each booking details
  58 |         await card1.locator(myBookingsPage.viewDetailsBtn).click();
  59 |         await expect(finalBookingPage.breadcrumbBookingId).toContainText(data.referenceNo);
  60 |         await expect(finalBookingPage.bookingEventTitle).toContainText(data.eventTitle);
  61 |         await expect(finalBookingPage.bookingEmail).toContainText(data.customer.cEmail);
  62 |         await expect(finalBookingPage.ticketsBooked).toContainText(data.noOfTickets);
  63 |         await expect(finalBookingPage.totalPaid).toContainText(data.totalCost);
  64 |         await expect(finalBookingPage.checkRefundEligibility).toContain(data.refund);
  65 |         await finalBookingPage.cancelBooking();
  66 |         await expect(myBookingsPage.page).toHaveURL(/bookings$/);
  67 |         await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) })).not.toBeVisible();
  68 |     });
  69 | }
  70 | 
```