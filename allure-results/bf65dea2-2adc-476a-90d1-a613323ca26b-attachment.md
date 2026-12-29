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

Locator: getByRole('heading')
Expected: visible
Error: strict mode violation: getByRole('heading') resolved to 6 elements:
    1) <h1 class="text-3xl font-bold text-gray-900">Upcoming Events</h1> aka getByRole('heading', { name: 'Upcoming Events' })
    2) <h3 class="font-semibold text-gray-900 text-[15px] line-clamp-2 hover:text-indigo-600 transition-colors mb-2 leading-snug">Dilli Diwali Mela</h3> aka getByRole('link', { name: 'Dilli Diwali Mela' })
    3) <h3 class="text-white font-bold text-sm mb-3">Rahul Shetty Academy</h3> aka getByRole('heading', { name: 'Rahul Shetty Academy' })
    4) <h3 class="text-white font-bold text-sm mb-3">Popular Courses</h3> aka getByRole('heading', { name: 'Popular Courses' })
    5) <h3 class="text-white font-bold text-sm mb-3">QA Job Hiring Platform</h3> aka getByRole('heading', { name: 'QA Job Hiring Platform' })
    6) <h3 class="text-white font-bold text-sm mb-3">EventHub Practice App</h3> aka getByRole('heading', { name: 'EventHub Practice App' })

Call log:
  - Expect "toBeVisible" getByRole('heading') with timeout 5000ms
  - waiting for getByRole('heading')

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
        - textbox "Search events, venues…" [ref=f1e30]: Dilli
        - combobox [ref=f1e32] [cursor=pointer]:
          - option "All Categories"
          - option "🎙 Conference"
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival" [selected]
        - combobox [ref=f1e34] [cursor=pointer]:
          - option "All Cities" [selected]
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad"
          - option "Chennai"
          - option "Pune"
        - button "Clear filters" [ref=f1e35] [cursor=pointer]
      - article [ref=f1e37]:
        - generic [ref=f1e38]:
          - img "Dilli Diwali Mela" [ref=f1e39]
          - generic [ref=f1e40]: Festival
          - generic [ref=f1e42]: Featured
        - generic [ref=f1e43]:
          - link [ref=f1e44] [cursor=pointer]:
            - /url: /events/285
            - heading "Dilli Diwali Mela" [level=3] [ref=f1e45]
          - generic [ref=f1e46]:
            - generic [ref=f1e47]: Tue, 20 Oct
            - generic [ref=f1e51]: Pragati Maidan Exhibition Grounds, Delhi
          - generic [ref=f1e55]:
            - generic [ref=f1e56]:
              - paragraph [ref=f1e57]: $300
              - generic [ref=f1e58]: 8 seats left!
            - link "Book Now" [active] [ref=f1e59] [cursor=pointer]:
              - /url: /events/285
      - link [ref=f1e61] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=f1e62]
  - contentinfo [ref=f1e65]:
    - generic [ref=f1e66]:
      - generic [ref=f1e67]:
        - generic [ref=f1e68]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e69]
          - paragraph [ref=f1e70]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e71]:
          - heading "Popular Courses" [level=3] [ref=f1e72]
          - list [ref=f1e73]:
            - listitem [ref=f1e74]:
              - link "Selenium WebDriver with Java" [ref=f1e75] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e76]:
              - link "Playwright with JavaScript" [ref=f1e77] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e78]:
              - link "RestAssured API Testing" [ref=f1e79] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e80]:
              - link "Cypress End-to-End Testing" [ref=f1e81] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e82]:
              - link "Appium Mobile Testing" [ref=f1e83] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e84]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e85]
          - paragraph [ref=f1e86]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e87] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e88]:
          - heading "EventHub Practice App" [level=3] [ref=f1e89]
          - list [ref=f1e90]:
            - listitem [ref=f1e91]:
              - link "Browse Events" [ref=f1e92] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e93]:
              - link "My Bookings" [ref=f1e94] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e95]:
              - link "Manage Events" [ref=f1e96] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e97]:
              - link "API Documentation" [ref=f1e98] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e99]:
        - paragraph [ref=f1e100]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e101]:
          - link "rahulshettyacademy.com →" [ref=f1e102] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e103] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e104]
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
> 60 |     await expect(bookEventPage.eventTitle).toBeVisible();
     |                                            ^ Error: expect(locator).toBeVisible() failed
  61 |     booking2.title = (await bookEventPage.eventTitle.textContent())!;
  62 |     await bookEventPage.ticketCount.getByText('+').click();
  63 |     booking2.ticketCount = (await bookEventPage.ticketsBought.textContent())!;
  64 |     await expect(booking2.ticketCount).toBe("2");
  65 |     await bookEventPage.nameInput.fill('Test User');
  66 |     await bookEventPage.emailInput.fill('testuser@abc.com');
  67 |     await bookEventPage.phoneInput.fill(`+91 89089 34030`);
  68 | 
  69 |     await bookEventPage.confirmBooking.click();
  70 |     await expect(bookEventPage.bookingConfrimation).toBeVisible();
  71 |     await expect(bookEventPage.ticketCount.textContent()).toBe(booking2.ticketCount);
  72 |     await expect(bookEventPage.bookingRefNumber.textContent()).not.toBeNull();
  73 |     const bookinRefNo2 = await bookEventPage.bookingRefNumber.textContent();
  74 | 
  75 |     await expect(booking1.title).not.toEqual(booking2.title);
  76 |     await expect(booking1.refNumber).not.toEqual(booking2.refNumber);
  77 | 
  78 |     await sharedComponentPage.myBookingsTab.click();
  79 |     await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  80 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${bookinRefNo2}`) })).toBeVisible();
  81 |     const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${bookinRefNo2}`) });
  82 |     expect(card1.getByText('confirmed')).toBeVisible();
  83 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking1.refNumber}`) })).toBeVisible();
  84 |     const card2 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
  85 |     expect(card2.getByText('confirmed')).toBeVisible();
  86 | 
  87 | });
```