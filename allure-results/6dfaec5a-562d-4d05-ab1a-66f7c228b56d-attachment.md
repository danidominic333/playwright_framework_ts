# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookeventpage.spec.ts >> Validate multiple bookings from book events page
- Location: tests/ui-tests/bookeventpage.spec.ts:11:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('booking-card').filter({ has: getByText('') }).getByText('confirmed')
Expected: visible
Error: strict mode violation: getByTestId('booking-card').filter({ has: getByText('') }).getByText('confirmed') resolved to 8 elements:
    1) <span class="↵        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold↵        bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200↵        ↵      ">confirmed</span> aka getByText('confirmed').first()
    2) <span class="↵        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold↵        bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200↵        ↵      ">confirmed</span> aka getByText('confirmed').nth(1)
    3) <span class="↵        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold↵        bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200↵        ↵      ">confirmed</span> aka getByText('confirmed').nth(2)
    4) <span class="↵        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold↵        bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200↵        ↵      ">confirmed</span> aka getByText('confirmed').nth(3)
    5) <span class="↵        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold↵        bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200↵        ↵      ">confirmed</span> aka getByText('confirmed').nth(4)
    6) <span class="↵        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold↵        bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200↵        ↵      ">confirmed</span> aka getByText('confirmed').nth(5)
    7) <span class="↵        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold↵        bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200↵        ↵      ">confirmed</span> aka locator('div:nth-child(7) > .flex.items-start > .flex-1 > .flex.items-center > .inline-flex')
    8) <span class="↵        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold↵        bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200↵        ↵      ">confirmed</span> aka locator('div:nth-child(8) > .flex.items-start > .flex-1 > .flex.items-center > .inline-flex')

Call log:
  - Expect "toBeVisible" getByTestId('booking-card').filter({ has: getByText('') }).getByText('confirmed') with timeout 5000ms
  - waiting for getByTestId('booking-card').filter({ has: getByText('') }).getByText('confirmed')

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
          - /url: /events
        - link "My Bookings" [active] [ref=f1e13] [cursor=pointer]:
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
                - generic [ref=f1e36]: D-DADKJT
                - generic [ref=f1e37]: confirmed
                - generic [ref=f1e38]: "#103651"
              - heading "Dilli Diwali Mela" [level=3] [ref=f1e39]
              - generic [ref=f1e40]:
                - generic [ref=f1e41]: 📅 20 Oct 2026
                - generic [ref=f1e42]: 🎫 2 tickets
                - generic [ref=f1e43]: 📍 Delhi
                - generic [ref=f1e44]: 🗓 Booked 14 Dec 2026
            - generic [ref=f1e45]:
              - paragraph [ref=f1e46]: $600
              - paragraph [ref=f1e47]: total
          - generic [ref=f1e48]:
            - link [ref=f1e49] [cursor=pointer]:
              - /url: /bookings/103651
              - button "View Details" [ref=f1e50]
            - button "Cancel Booking" [ref=f1e51] [cursor=pointer]
        - generic [ref=f1e52]:
          - generic [ref=f1e53]:
            - generic [ref=f1e54]:
              - generic [ref=f1e55]:
                - generic [ref=f1e56]: W-2QMNUR
                - generic [ref=f1e57]: confirmed
                - generic [ref=f1e58]: "#103650"
              - heading "World Tech Summit" [level=3] [ref=f1e59]
              - generic [ref=f1e60]:
                - generic [ref=f1e61]: 📅 18 Apr 2026
                - generic [ref=f1e62]: 🎫 1 ticket
                - generic [ref=f1e63]: 📍 Hyderabad
                - generic [ref=f1e64]: 🗓 Booked 14 Dec 2026
            - generic [ref=f1e65]:
              - paragraph [ref=f1e66]: $1,500
              - paragraph [ref=f1e67]: total
          - generic [ref=f1e68]:
            - link [ref=f1e69] [cursor=pointer]:
              - /url: /bookings/103650
              - button "View Details" [ref=f1e70]
            - button "Cancel Booking" [ref=f1e71] [cursor=pointer]
        - generic [ref=f1e72]:
          - generic [ref=f1e73]:
            - generic [ref=f1e74]:
              - generic [ref=f1e75]:
                - generic [ref=f1e76]: D-X3JAG9
                - generic [ref=f1e77]: confirmed
                - generic [ref=f1e78]: "#103649"
              - heading "Dilli Diwali Mela" [level=3] [ref=f1e79]
              - generic [ref=f1e80]:
                - generic [ref=f1e81]: 📅 20 Oct 2026
                - generic [ref=f1e82]: 🎫 2 tickets
                - generic [ref=f1e83]: 📍 Delhi
                - generic [ref=f1e84]: 🗓 Booked 14 Dec 2026
            - generic [ref=f1e85]:
              - paragraph [ref=f1e86]: $600
              - paragraph [ref=f1e87]: total
          - generic [ref=f1e88]:
            - link [ref=f1e89] [cursor=pointer]:
              - /url: /bookings/103649
              - button "View Details" [ref=f1e90]
            - button "Cancel Booking" [ref=f1e91] [cursor=pointer]
        - generic [ref=f1e92]:
          - generic [ref=f1e93]:
            - generic [ref=f1e94]:
              - generic [ref=f1e95]:
                - generic [ref=f1e96]: W-WZ4FWU
                - generic [ref=f1e97]: confirmed
                - generic [ref=f1e98]: "#103648"
              - heading "World Tech Summit" [level=3] [ref=f1e99]
              - generic [ref=f1e100]:
                - generic [ref=f1e101]: 📅 18 Apr 2026
                - generic [ref=f1e102]: 🎫 1 ticket
                - generic [ref=f1e103]: 📍 Hyderabad
                - generic [ref=f1e104]: 🗓 Booked 14 Dec 2026
            - generic [ref=f1e105]:
              - paragraph [ref=f1e106]: $1,500
              - paragraph [ref=f1e107]: total
          - generic [ref=f1e108]:
            - link [ref=f1e109] [cursor=pointer]:
              - /url: /bookings/103648
              - button "View Details" [ref=f1e110]
            - button "Cancel Booking" [ref=f1e111] [cursor=pointer]
        - generic [ref=f1e112]:
          - generic [ref=f1e113]:
            - generic [ref=f1e114]:
              - generic [ref=f1e115]:
                - generic [ref=f1e116]: W-WI6UVZ
                - generic [ref=f1e117]: confirmed
                - generic [ref=f1e118]: "#103647"
              - heading "World Tech Summit" [level=3] [ref=f1e119]
              - generic [ref=f1e120]:
                - generic [ref=f1e121]: 📅 18 Apr 2026
                - generic [ref=f1e122]: 🎫 1 ticket
                - generic [ref=f1e123]: 📍 Hyderabad
                - generic [ref=f1e124]: 🗓 Booked 14 Dec 2026
            - generic [ref=f1e125]:
              - paragraph [ref=f1e126]: $1,500
              - paragraph [ref=f1e127]: total
          - generic [ref=f1e128]:
            - link [ref=f1e129] [cursor=pointer]:
              - /url: /bookings/103647
              - button "View Details" [ref=f1e130]
            - button "Cancel Booking" [ref=f1e131] [cursor=pointer]
        - generic [ref=f1e132]:
          - generic [ref=f1e133]:
            - generic [ref=f1e134]:
              - generic [ref=f1e135]:
                - generic [ref=f1e136]: W-GGGBKT
                - generic [ref=f1e137]: confirmed
                - generic [ref=f1e138]: "#103646"
              - heading "World Tech Summit" [level=3] [ref=f1e139]
              - generic [ref=f1e140]:
                - generic [ref=f1e141]: 📅 18 Apr 2026
                - generic [ref=f1e142]: 🎫 1 ticket
                - generic [ref=f1e143]: 📍 Hyderabad
                - generic [ref=f1e144]: 🗓 Booked 14 Dec 2026
            - generic [ref=f1e145]:
              - paragraph [ref=f1e146]: $1,500
              - paragraph [ref=f1e147]: total
          - generic [ref=f1e148]:
            - link [ref=f1e149] [cursor=pointer]:
              - /url: /bookings/103646
              - button "View Details" [ref=f1e150]
            - button "Cancel Booking" [ref=f1e151] [cursor=pointer]
        - generic [ref=f1e152]:
          - generic [ref=f1e153]:
            - generic [ref=f1e154]:
              - generic [ref=f1e155]:
                - generic [ref=f1e156]: W-IDNFJE
                - generic [ref=f1e157]: confirmed
                - generic [ref=f1e158]: "#103645"
              - heading "World Tech Summit" [level=3] [ref=f1e159]
              - generic [ref=f1e160]:
                - generic [ref=f1e161]: 📅 18 Apr 2026
                - generic [ref=f1e162]: 🎫 1 ticket
                - generic [ref=f1e163]: 📍 Hyderabad
                - generic [ref=f1e164]: 🗓 Booked 14 Dec 2026
            - generic [ref=f1e165]:
              - paragraph [ref=f1e166]: $1,500
              - paragraph [ref=f1e167]: total
          - generic [ref=f1e168]:
            - link [ref=f1e169] [cursor=pointer]:
              - /url: /bookings/103645
              - button "View Details" [ref=f1e170]
            - button "Cancel Booking" [ref=f1e171] [cursor=pointer]
        - generic [ref=f1e172]:
          - generic [ref=f1e173]:
            - generic [ref=f1e174]:
              - generic [ref=f1e175]:
                - generic [ref=f1e176]: W-55PSX1
                - generic [ref=f1e177]: confirmed
                - generic [ref=f1e178]: "#103644"
              - heading "World Tech Summit" [level=3] [ref=f1e179]
              - generic [ref=f1e180]:
                - generic [ref=f1e181]: 📅 18 Apr 2026
                - generic [ref=f1e182]: 🎫 1 ticket
                - generic [ref=f1e183]: 📍 Hyderabad
                - generic [ref=f1e184]: 🗓 Booked 14 Dec 2026
            - generic [ref=f1e185]:
              - paragraph [ref=f1e186]: $1,500
              - paragraph [ref=f1e187]: total
          - generic [ref=f1e188]:
            - link [ref=f1e189] [cursor=pointer]:
              - /url: /bookings/103644
              - button "View Details" [ref=f1e190]
            - button "Cancel Booking" [ref=f1e191] [cursor=pointer]
  - contentinfo [ref=f1e192]:
    - generic [ref=f1e193]:
      - generic [ref=f1e194]:
        - generic [ref=f1e195]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e196]
          - paragraph [ref=f1e197]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e198]:
          - heading "Popular Courses" [level=3] [ref=f1e199]
          - list [ref=f1e200]:
            - listitem [ref=f1e201]:
              - link "Selenium WebDriver with Java" [ref=f1e202] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e203]:
              - link "Playwright with JavaScript" [ref=f1e204] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e205]:
              - link "RestAssured API Testing" [ref=f1e206] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e207]:
              - link "Cypress End-to-End Testing" [ref=f1e208] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e209]:
              - link "Appium Mobile Testing" [ref=f1e210] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e211]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e212]
          - paragraph [ref=f1e213]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e214] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e215]:
          - heading "EventHub Practice App" [level=3] [ref=f1e216]
          - list [ref=f1e217]:
            - listitem [ref=f1e218]:
              - link "Browse Events" [ref=f1e219] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e220]:
              - link "My Bookings" [ref=f1e221] [cursor=pointer]:
                - /url: ""
            - listitem [ref=f1e222]:
              - link "Manage Events" [ref=f1e223] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e224]:
              - link "API Documentation" [ref=f1e225] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e226]:
        - paragraph [ref=f1e227]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e228]:
          - link "rahulshettyacademy.com →" [ref=f1e229] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e230] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e231]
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
  46 |     const count = await bookEventPage.ticketsBought.textContent();
  47 |     await expect(count).toBe(booking1.ticketCount);
  48 |     await expect(bookEventPage.bookingRefNumber).toBeVisible();
  49 | 
  50 |     booking1.refNumber = (await bookEventPage.bookingRefNumber.textContent())!;
  51 | 
  52 |     await bookEventPage.browseMoreEventBtn.click();
  53 |     await expect(eventsPage.searchInput).toBeVisible();
  54 |     await eventsPage.searchInput.fill('Dilli');
  55 |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Festival' });
  56 |     await expect(eventsPage.eventCards).toHaveCount(1);
  57 |     await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  58 | 
  59 | 
  60 |     await expect(bookEventPage.eventTitle.first()).toBeVisible();
  61 |     booking2.title = (await bookEventPage.eventTitle.first().textContent())!;
  62 |     await bookEventPage.ticketIncrement.click();
  63 |     booking2.ticketCount = (await bookEventPage.ticketCount.textContent())!;
  64 |     await expect(booking2.ticketCount).toBe("2");
  65 |     await bookEventPage.nameInput.fill('Test User');
  66 |     await bookEventPage.emailInput.fill('testuser@abc.com');
  67 |     await bookEventPage.phoneInput.fill(`+91 89089 34030`);
  68 | 
  69 |     await bookEventPage.confirmBooking.click();
  70 |     await expect(bookEventPage.bookingConfrimation).toBeVisible();
  71 |     const count2 = await bookEventPage.ticketsBought.textContent();
  72 |     await expect(count2).toBe(booking2.ticketCount);
  73 |     await expect(bookEventPage.bookingRefNumber).toBeVisible();
  74 |     const bookinRefNo2 = await bookEventPage.bookingRefNumber.textContent();
  75 | 
  76 |     await expect(booking1.title).not.toEqual(booking2.title);
  77 |     await expect(booking1.refNumber).not.toEqual(booking2.refNumber);
  78 | 
  79 |     await sharedComponentPage.myBookingsTab.click();
  80 |     await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  81 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${bookinRefNo2}`) })).toBeVisible();
  82 |     const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${bookinRefNo2}`) });
  83 |     await expect(card1.getByText('confirmed')).toBeVisible();
  84 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking1.refNumber}`) })).toBeVisible();
  85 |     const card2 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
> 86 |     await expect(card2.getByText('confirmed')).toBeVisible();
     |                                                ^ Error: expect(locator).toBeVisible() failed
  87 | 
  88 | });
```