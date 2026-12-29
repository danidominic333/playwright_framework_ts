# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookeventpage.spec.ts >> Validate multiple bookings from book events page
- Location: tests/ui-tests/bookeventpage.spec.ts:11:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "1"
Received: Promise {}
```

```
Error: locator.textContent: Test ended.
Call log:
  - waiting for locator('#ticket-count')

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
                  - paragraph [ref=f1e65]: 7 / 500 seats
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
            - heading "Booking Confirmed! 🎉" [level=3] [ref=f1e84]
            - paragraph [ref=f1e85]: Your tickets are reserved.
            - generic [ref=f1e86]:
              - generic [ref=f1e87]:
                - generic [ref=f1e88]: Booking Ref
                - generic [ref=f1e89]: W-ED8SPU
              - generic [ref=f1e90]:
                - generic [ref=f1e91]: Customer
                - generic [ref=f1e92]: testuser@abc.com
              - generic [ref=f1e93]:
                - generic [ref=f1e94]: Tickets
                - generic [ref=f1e95]: "1"
              - generic [ref=f1e96]:
                - generic [ref=f1e97]: Total
                - generic [ref=f1e98]: $1,500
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
  1  | import { test, expect } from '../../src/fixtures/ui-fixture';
  2  | 
  3  | type BookingDetails = {
  4  |     title: string,
  5  |     ticketCount: string,
  6  |     status: 'confirmed',
  7  |     totalCost?: string,
  8  |     refNumber: string,
  9  | }
  10 | 
  11 | test.only('Validate multiple bookings from book events page', async ({ homePage, eventsPage, bookEventPage, sharedComponentPage, myBookingsPage }) => {
  12 |     // 1. Initialize objects inside the test scope so they aren't undefined at runtime
  13 |     const booking1: BookingDetails = {
  14 |         title: '',
  15 |         ticketCount: '',
  16 |         status: 'confirmed',
  17 |         refNumber: '',
  18 |     };
  19 | 
  20 |     const booking2: BookingDetails = {
  21 |         title: '',
  22 |         ticketCount: '',
  23 |         status: 'confirmed',
  24 |         refNumber: '',
  25 |     };
  26 |     await homePage.browseEventsButton.click();
  27 |     await expect(eventsPage.searchInput).toBeVisible();
  28 |     await eventsPage.searchInput.fill('World');
  29 |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Conference' });
  30 |     await eventsPage.eventCityDropdown.selectOption({ value: 'Hyderabad' });
  31 |     await expect(eventsPage.eventCards).toHaveCount(1);
  32 |     await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  33 | 
  34 |     await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
  35 |     await expect(bookEventPage.eventTitle.first()).toBeVisible();
  36 |     booking1.title = (await bookEventPage.eventTitle.first().textContent())!;
  37 |     booking1.ticketCount = (await bookEventPage.ticketCount.textContent())!;
  38 |     await expect(booking1.ticketCount).toBe("1");
  39 |     await bookEventPage.nameInput.fill('Test User');
  40 |     await bookEventPage.emailInput.fill('testuser@abc.com');
  41 |     await bookEventPage.phoneInput.fill(`+91 89089 34030`);
  42 | 
  43 |     await bookEventPage.page.pause();
  44 |     await bookEventPage.confirmBooking.click();
  45 |     await expect(bookEventPage.bookingConfrimation).toBeVisible();
> 46 |     await expect(bookEventPage.ticketCount.textContent()).toBe(booking1.ticketCount);
     |                                            ^ Error: locator.textContent: Test ended.
  47 |     await expect(bookEventPage.bookingRefNumber).toBeVisible();
  48 | 
  49 |     booking1.refNumber = (await bookEventPage.bookingRefNumber.textContent())!;
  50 | 
  51 |     await bookEventPage.browseMoreEventBtn.click();
  52 |     await expect(eventsPage.searchInput).toBeVisible();
  53 |     await eventsPage.searchInput.fill('Dilli');
  54 |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Festival' });
  55 |     await expect(eventsPage.eventCards).toHaveCount(1);
  56 |     await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  57 | 
  58 | 
  59 |     await expect(bookEventPage.eventTitle).toBeVisible();
  60 |     booking2.title = (await bookEventPage.eventTitle.textContent())!;
  61 |     await bookEventPage.ticketCount.getByText('+').click();
  62 |     booking2.ticketCount = (await bookEventPage.ticketCount.textContent())!;
  63 |     await expect(booking2.ticketCount).toBe("2");
  64 |     await bookEventPage.nameInput.fill('Test User');
  65 |     await bookEventPage.emailInput.fill('testuser@abc.com');
  66 |     await bookEventPage.phoneInput.fill(`+91 89089 34030`);
  67 | 
  68 |     await bookEventPage.confirmBooking.click();
  69 |     await expect(bookEventPage.bookingConfrimation).toBeVisible();
  70 |     await expect(bookEventPage.ticketCount.textContent()).toBe(booking2.ticketCount);
  71 |     await expect(bookEventPage.bookingRefNumber.textContent()).not.toBeNull();
  72 |     const bookinRefNo2 = await bookEventPage.bookingRefNumber.textContent();
  73 | 
  74 |     await expect(booking1.title).not.toEqual(booking2.title);
  75 |     await expect(booking1.refNumber).not.toEqual(booking2.refNumber);
  76 | 
  77 |     await sharedComponentPage.myBookingsTab.click();
  78 |     await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  79 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${bookinRefNo2}`) })).toBeVisible();
  80 |     const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${bookinRefNo2}`) });
  81 |     expect(card1.getByText('confirmed')).toBeVisible();
  82 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking1.refNumber}`) })).toBeVisible();
  83 |     const card2 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
  84 |     expect(card2.getByText('confirmed')).toBeVisible();
  85 | 
  86 | });
```