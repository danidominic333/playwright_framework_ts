# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookeventpage.spec.ts >> Validate multiple bookings from book events page
- Location: tests/ui-tests/bookeventpage.spec.ts:11:6

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('#ticket-count').getByRole('button', { name: '+' })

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
> 62 |     await bookEventPage.ticketCount.getByRole('button', { name: '+' }).click();
     |                                                                        ^ Error: locator.click: Target page, context or browser has been closed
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