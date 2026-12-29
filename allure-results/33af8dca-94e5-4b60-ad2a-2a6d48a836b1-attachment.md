# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookingTest.spec.ts >> [1]Validate bookings from book events page using Test User1
- Location: tests/ui-tests/bookingTest.spec.ts:6:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('refund-result').locator('span > strong')
Expected substring: "Eligible for refund."
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByTestId('refund-result').locator('span > strong') with timeout 5000ms
  - waiting for getByTestId('refund-result').locator('span > strong')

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
    - text: / H-X01QVU
  - text: H-X01QVU confirmed
  - heading "Hollywood Monsoon Night — Los Angeles" [level=1]
  - button "Cancel Booking"
  - heading "Event Details" [level=2]
  - text: Event Hollywood Monsoon Night — Los Angeles Category Concert Date Saturday, 11 July 2026 Venue Dome, NSCI SVP Stadium, Worli City Los Angeles
  - heading "Customer Details" [level=2]
  - text: Name Test User1 Email testuser1@abc.com Phone +91 89089 34030
  - heading "Payment Summary" [level=2]
  - text: Tickets 1 Price per ticket $2,500 Total Paid $2,500
  - heading "Refund" [level=2]
  - button "Check eligibility for refund?"
  - heading "Booking Information" [level=2]
  - text: "Booked on Tuesday, 29 December 2026 Booking ID #125187"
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
  30 |         for (let n = 1; n < tickets; n++) {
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
  41 |         await expect(count).toBe(data.noOfTickets);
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
> 64 |         await expect(finalBookingPage.refundResult).toContainText(data.refund);
     |                                                     ^ Error: expect(locator).toContainText(expected) failed
  65 |         await finalBookingPage.cancelBooking();
  66 |         await expect(myBookingsPage.page).toHaveURL(/bookings$/);
  67 |         await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) })).not.toBeVisible();
  68 |     });
  69 | }
  70 | 
```