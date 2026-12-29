# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookeventpage.spec.ts >> Validate multiple bookings from book events page
- Location: tests/ui-tests/bookeventpage.spec.ts:11:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('event-card').first().locator(getByTestId('book-now-btn'))
    - locator resolved to <a id="book-now-btn" href="/events/285" aria-disabled="true" data-testid="book-now-btn" class="↵              px-4 py-2 rounded-lg text-sm font-semibold transition-colors↵              bg-gray-100 text-gray-400 pointer-events-none↵            ">Sold Out</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    18 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying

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
          - /url: ""
        - link "API Docs" [ref=f1e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=f1e16] [cursor=pointer]
        - generic [ref=f1e19]:
          - generic "danidominic@gmail.com" [ref=f1e20]
          - button "Logout" [ref=f1e21] [cursor=pointer]
  - main [ref=f1e22]:
    - generic [ref=f1e23]:
      - generic [ref=f1e24]:
        - generic [ref=f1e25]:
          - heading "My Bookings" [level=1] [ref=f1e26]
          - paragraph [ref=f1e27]: View and manage all your ticket bookings
        - generic [ref=f1e28]:
          - button "Clear all bookings" [ref=f1e29] [cursor=pointer]
          - paragraph [ref=f1e30]: Do this often for clean test data.
      - generic [ref=f1e31]:
        - generic [ref=f1e32]:
          - generic [ref=f1e33]:
            - generic [ref=f1e34]:
              - generic [ref=f1e35]:
                - generic [ref=f1e36]: W-8VBGU8
                - generic [ref=f1e37]: confirmed
                - generic [ref=f1e38]: "#105568"
              - heading "World Tech Summit" [level=3] [ref=f1e39]
              - generic [ref=f1e40]:
                - generic [ref=f1e41]: 📅 18 Apr 2026
                - generic [ref=f1e42]: 🎫 1 ticket
                - generic [ref=f1e43]: 📍 Hyderabad
                - generic [ref=f1e44]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e45]:
              - paragraph [ref=f1e46]: $1,500
              - paragraph [ref=f1e47]: total
          - generic [ref=f1e48]:
            - link [ref=f1e49] [cursor=pointer]:
              - /url: /bookings/105568
              - button "View Details" [ref=f1e50]
            - button "Cancel Booking" [ref=f1e51] [cursor=pointer]
        - generic [ref=f1e52]:
          - generic [ref=f1e53]:
            - generic [ref=f1e54]:
              - generic [ref=f1e55]:
                - generic [ref=f1e56]: D-U7OLI2
                - generic [ref=f1e57]: confirmed
                - generic [ref=f1e58]: "#105567"
              - heading "Dilli Diwali Mela" [level=3] [ref=f1e59]
              - generic [ref=f1e60]:
                - generic [ref=f1e61]: 📅 20 Oct 2026
                - generic [ref=f1e62]: 🎫 2 tickets
                - generic [ref=f1e63]: 📍 Delhi
                - generic [ref=f1e64]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e65]:
              - paragraph [ref=f1e66]: $600
              - paragraph [ref=f1e67]: total
          - generic [ref=f1e68]:
            - link [ref=f1e69] [cursor=pointer]:
              - /url: /bookings/105567
              - button "View Details" [ref=f1e70]
            - button "Cancel Booking" [ref=f1e71] [cursor=pointer]
        - generic [ref=f1e72]:
          - generic [ref=f1e73]:
            - generic [ref=f1e74]:
              - generic [ref=f1e75]:
                - generic [ref=f1e76]: W-N9KDUC
                - generic [ref=f1e77]: confirmed
                - generic [ref=f1e78]: "#105566"
              - heading "World Tech Summit" [level=3] [ref=f1e79]
              - generic [ref=f1e80]:
                - generic [ref=f1e81]: 📅 18 Apr 2026
                - generic [ref=f1e82]: 🎫 1 ticket
                - generic [ref=f1e83]: 📍 Hyderabad
                - generic [ref=f1e84]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e85]:
              - paragraph [ref=f1e86]: $1,500
              - paragraph [ref=f1e87]: total
          - generic [ref=f1e88]:
            - link [ref=f1e89] [cursor=pointer]:
              - /url: /bookings/105566
              - button "View Details" [ref=f1e90]
            - button "Cancel Booking" [ref=f1e91] [cursor=pointer]
        - generic [ref=f1e92]:
          - generic [ref=f1e93]:
            - generic [ref=f1e94]:
              - generic [ref=f1e95]:
                - generic [ref=f1e96]: D-WPSZ2K
                - generic [ref=f1e97]: confirmed
                - generic [ref=f1e98]: "#105564"
              - heading "Dilli Diwali Mela" [level=3] [ref=f1e99]
              - generic [ref=f1e100]:
                - generic [ref=f1e101]: 📅 20 Oct 2026
                - generic [ref=f1e102]: 🎫 2 tickets
                - generic [ref=f1e103]: 📍 Delhi
                - generic [ref=f1e104]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e105]:
              - paragraph [ref=f1e106]: $600
              - paragraph [ref=f1e107]: total
          - generic [ref=f1e108]:
            - link [ref=f1e109] [cursor=pointer]:
              - /url: /bookings/105564
              - button "View Details" [ref=f1e110]
            - button "Cancel Booking" [ref=f1e111] [cursor=pointer]
        - generic [ref=f1e112]:
          - generic [ref=f1e113]:
            - generic [ref=f1e114]:
              - generic [ref=f1e115]:
                - generic [ref=f1e116]: W-QKBB5P
                - generic [ref=f1e117]: confirmed
                - generic [ref=f1e118]: "#105563"
              - heading "World Tech Summit" [level=3] [ref=f1e119]
              - generic [ref=f1e120]:
                - generic [ref=f1e121]: 📅 18 Apr 2026
                - generic [ref=f1e122]: 🎫 1 ticket
                - generic [ref=f1e123]: 📍 Hyderabad
                - generic [ref=f1e124]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e125]:
              - paragraph [ref=f1e126]: $1,500
              - paragraph [ref=f1e127]: total
          - generic [ref=f1e128]:
            - link [ref=f1e129] [cursor=pointer]:
              - /url: /bookings/105563
              - button "View Details" [ref=f1e130]
            - button "Cancel Booking" [ref=f1e131] [cursor=pointer]
        - generic [ref=f1e132]:
          - generic [ref=f1e133]:
            - generic [ref=f1e134]:
              - generic [ref=f1e135]:
                - generic [ref=f1e136]: D-152PM5
                - generic [ref=f1e137]: confirmed
                - generic [ref=f1e138]: "#105557"
              - heading "Dilli Diwali Mela" [level=3] [ref=f1e139]
              - generic [ref=f1e140]:
                - generic [ref=f1e141]: 📅 20 Oct 2026
                - generic [ref=f1e142]: 🎫 2 tickets
                - generic [ref=f1e143]: 📍 Delhi
                - generic [ref=f1e144]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e145]:
              - paragraph [ref=f1e146]: $600
              - paragraph [ref=f1e147]: total
          - generic [ref=f1e148]:
            - link [ref=f1e149] [cursor=pointer]:
              - /url: /bookings/105557
              - button "View Details" [ref=f1e150]
            - button "Cancel Booking" [ref=f1e151] [cursor=pointer]
        - generic [ref=f1e152]:
          - generic [ref=f1e153]:
            - generic [ref=f1e154]:
              - generic [ref=f1e155]:
                - generic [ref=f1e156]: W-QLIOJ5
                - generic [ref=f1e157]: confirmed
                - generic [ref=f1e158]: "#105556"
              - heading "World Tech Summit" [level=3] [ref=f1e159]
              - generic [ref=f1e160]:
                - generic [ref=f1e161]: 📅 18 Apr 2026
                - generic [ref=f1e162]: 🎫 1 ticket
                - generic [ref=f1e163]: 📍 Hyderabad
                - generic [ref=f1e164]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e165]:
              - paragraph [ref=f1e166]: $1,500
              - paragraph [ref=f1e167]: total
          - generic [ref=f1e168]:
            - link [ref=f1e169] [cursor=pointer]:
              - /url: /bookings/105556
              - button "View Details" [ref=f1e170]
            - button "Cancel Booking" [ref=f1e171] [cursor=pointer]
        - generic [ref=f1e172]:
          - generic [ref=f1e173]:
            - generic [ref=f1e174]:
              - generic [ref=f1e175]:
                - generic [ref=f1e176]: D-RZU6NC
                - generic [ref=f1e177]: confirmed
                - generic [ref=f1e178]: "#105550"
              - heading "Dilli Diwali Mela" [level=3] [ref=f1e179]
              - generic [ref=f1e180]:
                - generic [ref=f1e181]: 📅 20 Oct 2026
                - generic [ref=f1e182]: 🎫 2 tickets
                - generic [ref=f1e183]: 📍 Delhi
                - generic [ref=f1e184]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e185]:
              - paragraph [ref=f1e186]: $600
              - paragraph [ref=f1e187]: total
          - generic [ref=f1e188]:
            - link [ref=f1e189] [cursor=pointer]:
              - /url: /bookings/105550
              - button "View Details" [ref=f1e190]
            - button "Cancel Booking" [ref=f1e191] [cursor=pointer]
        - generic [ref=f1e192]:
          - generic [ref=f1e193]:
            - generic [ref=f1e194]:
              - generic [ref=f1e195]:
                - generic [ref=f1e196]: W-53G07D
                - generic [ref=f1e197]: confirmed
                - generic [ref=f1e198]: "#105549"
              - heading "World Tech Summit" [level=3] [ref=f1e199]
              - generic [ref=f1e200]:
                - generic [ref=f1e201]: 📅 18 Apr 2026
                - generic [ref=f1e202]: 🎫 1 ticket
                - generic [ref=f1e203]: 📍 Hyderabad
                - generic [ref=f1e204]: 🗓 Booked 15 Dec 2026
            - generic [ref=f1e205]:
              - paragraph [ref=f1e206]: $1,500
              - paragraph [ref=f1e207]: total
          - generic [ref=f1e208]:
            - link [ref=f1e209] [cursor=pointer]:
              - /url: /bookings/105549
              - button "View Details" [ref=f1e210]
            - button "Cancel Booking" [ref=f1e211] [cursor=pointer]
  - contentinfo [ref=f1e212]:
    - generic [ref=f1e213]:
      - generic [ref=f1e214]:
        - generic [ref=f1e215]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e216]
          - paragraph [ref=f1e217]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e218]:
          - heading "Popular Courses" [level=3] [ref=f1e219]
          - list [ref=f1e220]:
            - listitem [ref=f1e221]:
              - link "Selenium WebDriver with Java" [ref=f1e222] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e223]:
              - link "Playwright with JavaScript" [ref=f1e224] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e225]:
              - link "RestAssured API Testing" [ref=f1e226] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e227]:
              - link "Cypress End-to-End Testing" [ref=f1e228] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e229]:
              - link "Appium Mobile Testing" [ref=f1e230] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e231]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e232]
          - paragraph [ref=f1e233]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e234] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e235]:
          - heading "EventHub Practice App" [level=3] [ref=f1e236]
          - list [ref=f1e237]:
            - listitem [ref=f1e238]:
              - link "Browse Events" [ref=f1e239] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e240]:
              - link "My Bookings" [ref=f1e241] [cursor=pointer]:
                - /url: ""
            - listitem [ref=f1e242]:
              - link "Manage Events" [ref=f1e243] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e244]:
              - link "API Documentation" [ref=f1e245] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e246]:
        - paragraph [ref=f1e247]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e248]:
          - link "rahulshettyacademy.com →" [ref=f1e249] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e250] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e251]
```

# Test source

```ts
  1   | import { test, expect } from '../../src/fixtures/ui-fixture';
  2   | 
  3   | type BookingDetails = {
  4   |     title: string,
  5   |     ticketCount: string,
  6   |     status: 'confirmed',
  7   |     totalCost: string,
  8   |     refNumber: string,
  9   | }
  10  | 
  11  | test.only('Validate multiple bookings from book events page', async ({ homePage, eventsPage, bookEventPage, sharedComponentPage, myBookingsPage, finalBookingPage }) => {
  12  |     // 1. Initialize objects inside the test scope so they aren't undefined at runtime
  13  |     const booking1: BookingDetails = {
  14  |         title: '',
  15  |         ticketCount: '',
  16  |         status: 'confirmed',
  17  |         refNumber: '',
  18  |         totalCost: ''
  19  |     };
  20  | 
  21  |     const booking2: BookingDetails = {
  22  |         title: '',
  23  |         ticketCount: '',
  24  |         status: 'confirmed',
  25  |         refNumber: '',
  26  |         totalCost: ''
  27  |     };
  28  |     await homePage.browseEventsButton.click();
  29  |     await expect(eventsPage.searchInput).toBeVisible();
  30  |     await eventsPage.searchInput.fill('World');
  31  |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Conference' });
  32  |     await eventsPage.eventCityDropdown.selectOption({ value: 'Hyderabad' });
  33  |     await expect(eventsPage.eventCards).toHaveCount(1);
  34  |     await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  35  | 
  36  |     await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
  37  |     await expect(bookEventPage.eventTitle.first()).toContainText('World');
  38  |     booking1.title = (await bookEventPage.eventTitle.first().textContent())!;
  39  |     booking1.ticketCount = (await bookEventPage.ticketCount.textContent())!;
  40  |     await expect(booking1.ticketCount).toBe("1");
  41  |     await bookEventPage.nameInput.fill('Test User');
  42  |     await bookEventPage.emailInput.fill('testuser@abc.com');
  43  |     await bookEventPage.phoneInput.fill(`+91 89089 34030`);
  44  | 
  45  |     await bookEventPage.confirmBooking.click();
  46  |     await expect(bookEventPage.bookingConfrimation).toBeVisible();
  47  |     const count = await bookEventPage.ticketsBought.textContent();
  48  |     await expect(count).toBe(booking1.ticketCount);
  49  |     await expect(bookEventPage.bookingRefNumber).toBeVisible();
  50  | 
  51  |     booking1.refNumber = (await bookEventPage.bookingRefNumber.textContent())!;
  52  |     booking1.totalCost = (await bookEventPage.totalCost.textContent())!
  53  | 
  54  |     await bookEventPage.browseMoreEventBtn.click();
  55  |     await expect(eventsPage.searchInput).toBeVisible();
  56  |     await eventsPage.searchInput.fill('Dilli');
  57  |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Festival' });
  58  |     await expect(eventsPage.eventCards).toHaveCount(1);
> 59  |     await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
      |                                                                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  60  | 
  61  | 
  62  |     await expect(bookEventPage.eventTitle.first()).toContainText('Dilli');
  63  |     booking2.title = (await bookEventPage.eventTitle.first().textContent())!;
  64  |     await bookEventPage.ticketIncrement.click();
  65  |     booking2.ticketCount = (await bookEventPage.ticketCount.textContent())!;
  66  |     await expect(booking2.ticketCount).toBe("2");
  67  |     await bookEventPage.nameInput.fill('Test User');
  68  |     await bookEventPage.emailInput.fill('testuser@abc.com');
  69  |     await bookEventPage.phoneInput.fill(`+91 89089 34030`);
  70  | 
  71  |     await bookEventPage.confirmBooking.click();
  72  |     await expect(bookEventPage.bookingConfrimation).toBeVisible();
  73  |     const count2 = await bookEventPage.ticketsBought.textContent();
  74  |     await expect(count2).toBe(booking2.ticketCount);
  75  |     await expect(bookEventPage.bookingRefNumber).toBeVisible();
  76  |     booking2.refNumber = (await bookEventPage.bookingRefNumber.textContent())!;
  77  |     booking2.totalCost = (await bookEventPage.totalCost.textContent())!
  78  | 
  79  |     await expect(booking1.title).not.toEqual(booking2.title);
  80  |     await expect(booking1.refNumber).not.toEqual(booking2.refNumber);
  81  | 
  82  |     console.log(booking1);
  83  |     console.log(booking2);
  84  | 
  85  |     await sharedComponentPage.myBookingsTab.click();
  86  |     await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  87  |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking1.refNumber}`) })).toBeVisible();
  88  |     const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking1.refNumber}`) });
  89  |     await expect(card1.getByText('confirmed')).toBeVisible();
  90  |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) })).toBeVisible();
  91  |     const card2 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
  92  |     await expect(card2.getByText('confirmed')).toBeVisible();
  93  | 
  94  |     //Clicking on each card and validating each booking details
  95  |     await card1.locator(myBookingsPage.viewDetailsBtn).click();
  96  |     await expect(finalBookingPage.breadcrumbBookingId).toContainText(booking1.refNumber);
  97  |     await expect(finalBookingPage.bookingEventTitle).toContainText(booking1.title);
  98  |     await expect(finalBookingPage.bookingEmail).toContainText('testuser@abc.com');
  99  |     await expect(finalBookingPage.ticketsBooked).toContainText(booking1.ticketCount);
  100 |     await expect(finalBookingPage.totalPaid).toContainText(booking1.totalCost);
  101 |     await sharedComponentPage.myBookingsTab.click();
  102 | 
  103 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) })).toBeVisible();
  104 |     const secondBookingCard = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
  105 |     await secondBookingCard.locator(myBookingsPage.viewDetailsBtn).click();
  106 |     await expect(finalBookingPage.breadcrumbBookingId).toContainText(booking2.refNumber);
  107 |     await expect(finalBookingPage.bookingEventTitle).toContainText(booking2.title);
  108 |     await expect(finalBookingPage.bookingEmail).toContainText('testuser@abc.com');
  109 |     await expect(finalBookingPage.ticketsBooked).toContainText(booking2.ticketCount);
  110 |     await expect(finalBookingPage.totalPaid).toContainText(booking2.totalCost);
  111 | 
  112 | 
  113 | });
```