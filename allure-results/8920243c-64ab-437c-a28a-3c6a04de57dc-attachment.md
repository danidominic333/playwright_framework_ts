# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookingTest.spec.ts >> [2]Validate bookings from book events page using Test User2
- Location: tests/ui-tests/bookingTest.spec.ts:6:5

# Error details

```
Error: locator.selectOption: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('combobox').filter({ has: locator('option').filter({ hasText: 'All Cities' }) })
    - locator resolved to <select class="↵          w-full px-3 py-2 rounded-lg border text-sm text-gray-900 bg-white↵          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent↵          transition-colors duration-150 appearance-none cursor-pointer↵          border-gray-300 hover:border-gray-400↵        ">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    25 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms
    - waiting for element to be visible and enabled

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
> 22 |         await eventsPage.eventCityDropdown.selectOption({ value: data.eventCity });
     |                                            ^ Error: locator.selectOption: Target page, context or browser has been closed
  23 |         await expect(eventsPage.eventCards).toHaveCount(1);
  24 |         await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  25 | 
  26 |         await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
  27 |         await expect(bookEventPage.eventTitle.first()).toContainText(data.eventTitle);
  28 |         await expect(bookEventPage.ticketCount).toHaveText("1");
  29 |         await bookEventPage.nameInput.fill(data.customer.cName);
  30 |         await bookEventPage.emailInput.fill(data.customer.cEmail);
  31 |         await bookEventPage.phoneInput.fill(data.customer.cPhone);
  32 | 
  33 |         await bookEventPage.confirmBooking.click();
  34 |         await expect(bookEventPage.bookingConfrimation).toBeVisible();
  35 |         const count = await bookEventPage.ticketsBought.textContent();
  36 |         await expect(count).toBe(data.noOfTickets);
  37 |         await expect(bookEventPage.bookingRefNumber).toBeVisible();
  38 | 
  39 |         data.referenceNo = (await bookEventPage.bookingRefNumber.textContent())!;
  40 |         data.refund = (await bookEventPage.totalCost.textContent())!
  41 | 
  42 |         await bookEventPage.browseMoreEventBtn.click();
  43 |         await expect(eventsPage.searchInput).toBeVisible();
  44 | 
  45 | 
  46 |         await sharedComponentPage.myBookingsTab.click();
  47 |         await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  48 |         await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) })).toBeVisible();
  49 |         const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) });
  50 |         await expect(card1.getByText('confirmed')).toBeVisible();
  51 | 
  52 |         //Clicking on each card and validating each booking details
  53 |         await card1.locator(myBookingsPage.viewDetailsBtn).click();
  54 |         await expect(finalBookingPage.breadcrumbBookingId).toContainText(data.referenceNo);
  55 |         await expect(finalBookingPage.bookingEventTitle).toContainText(data.eventTitle);
  56 |         await expect(finalBookingPage.bookingEmail).toContainText(data.customer.cEmail);
  57 |         await expect(finalBookingPage.ticketsBooked).toContainText(data.noOfTickets);
  58 |         await expect(finalBookingPage.totalPaid).toContainText(data.refund);
  59 |     });
  60 | }
  61 | 
```