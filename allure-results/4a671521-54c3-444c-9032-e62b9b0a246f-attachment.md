# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookingTest.spec.ts >> [1]Validate bookings from book events page using Test User1
- Location: tests/ui-tests/bookingTest.spec.ts:6:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('link', { name: 'Browse Events', exact: true })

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
  8  |         const homePage = pm.getHomePage();
  9  |         const bookEventPage = pm.getBookEventPage();
  10 |         const eventsPage = pm.getEventsPage();
  11 |         const myBookingsPage = pm.getMyBookingsPage();
  12 |         const finalBookingPage = pm.getFinalBookingDetailsPage();
  13 |         const sharedComponentPage = pm.getSharedComponentPage();
  14 | 
> 15 |         await homePage.browseEventsButton.click();
     |                                           ^ Error: locator.click: Target page, context or browser has been closed
  16 |         await expect(eventsPage.searchInput).toBeVisible();
  17 |         await eventsPage.searchInput.fill(data.eventTitle);
  18 |         await eventsPage.eventTypeDropdown.selectOption({ value: data.eventType });
  19 |         await eventsPage.eventCityDropdown.selectOption({ value: data.eventCity });
  20 |         await expect(eventsPage.eventCards).toHaveCount(1);
  21 |         await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  22 | 
  23 |         await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
  24 |         await expect(bookEventPage.eventTitle.first()).toContainText(data.eventTitle);
  25 |         await expect(bookEventPage.ticketCount).toHaveText("1");
  26 |         await bookEventPage.nameInput.fill(data.customer.cName);
  27 |         await bookEventPage.emailInput.fill(data.customer.cEmail);
  28 |         await bookEventPage.phoneInput.fill(data.customer.cPhone);
  29 | 
  30 |         await bookEventPage.confirmBooking.click();
  31 |         await expect(bookEventPage.bookingConfrimation).toBeVisible();
  32 |         const count = await bookEventPage.ticketsBought.textContent();
  33 |         await expect(count).toBe(data.noOfTickets);
  34 |         await expect(bookEventPage.bookingRefNumber).toBeVisible();
  35 | 
  36 |         data.referenceNo = (await bookEventPage.bookingRefNumber.textContent())!;
  37 |         data.refund = (await bookEventPage.totalCost.textContent())!
  38 | 
  39 |         await bookEventPage.browseMoreEventBtn.click();
  40 |         await expect(eventsPage.searchInput).toBeVisible();
  41 | 
  42 | 
  43 |         await sharedComponentPage.myBookingsTab.click();
  44 |         await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  45 |         await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) })).toBeVisible();
  46 |         const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) });
  47 |         await expect(card1.getByText('confirmed')).toBeVisible();
  48 | 
  49 |         //Clicking on each card and validating each booking details
  50 |         await card1.locator(myBookingsPage.viewDetailsBtn).click();
  51 |         await expect(finalBookingPage.breadcrumbBookingId).toContainText(data.referenceNo);
  52 |         await expect(finalBookingPage.bookingEventTitle).toContainText(data.eventTitle);
  53 |         await expect(finalBookingPage.bookingEmail).toContainText(data.customer.cEmail);
  54 |         await expect(finalBookingPage.ticketsBooked).toContainText(data.noOfTickets);
  55 |         await expect(finalBookingPage.totalPaid).toContainText(data.refund);
  56 |     });
  57 | }
  58 | 
```