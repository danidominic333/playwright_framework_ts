# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookeventpage.spec.ts >> Validate multiple bookings from book events page
- Location: tests/ui-tests/bookeventpage.spec.ts:11:6

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#booking-id').locator('..').locator('h3')
Expected substring: "Rahul Shetty Academy"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('#booking-id').locator('..').locator('h3') with timeout 5000ms
  - waiting for locator('#booking-id').locator('..').locator('h3')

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
    - link "My Bookings":
      - /url: /bookings
    - text: / W-QLIOJ5
  - text: W-QLIOJ5 confirmed
  - heading "World Tech Summit" [level=1]
  - button "Cancel Booking"
  - heading "Event Details" [level=2]
  - text: Event World Tech Summit Category Conference Date Saturday, 18 April 2026 Venue Hyderabad, Hitech city City Hyderabad
  - heading "Customer Details" [level=2]
  - text: Name Test User Email testuser@abc.com Phone +91 89089 34030
  - heading "Payment Summary" [level=2]
  - text: Tickets 1 Price per ticket $1,500 Total Paid $1,500
  - heading "Refund" [level=2]
  - button "Check eligibility for refund?"
  - heading "Booking Information" [level=2]
  - text: "Booked on Tuesday, 15 December 2026 Booking ID #105556"
  - link "← Back to My Bookings":
    - /url: /bookings
    - button "← Back to My Bookings"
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
  37  |     await expect(bookEventPage.eventTitle.first()).toBeVisible();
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
  59  |     await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  60  | 
  61  | 
  62  |     await expect(bookEventPage.eventTitle.first()).toBeVisible();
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
> 97  |     await expect(finalBookingPage.bookingEventTitle).toContainText(booking1.title);
      |                                                      ^ Error: expect(locator).toContainText(expected) failed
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