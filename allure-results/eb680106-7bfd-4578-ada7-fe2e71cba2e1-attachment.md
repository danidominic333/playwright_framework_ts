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

Locator: locator('nav a~span.text-gray-900')
Expected substring: "W-C8CAPU"
Received string:    "D-880WCZ"
Timeout: 5000ms

Call log:
  - Expect "toContainText" locator('nav a~span.text-gray-900') with timeout 5000ms
  - waiting for locator('nav a~span.text-gray-900')
    7 × locator resolved to <span class="text-gray-900 font-mono">D-880WCZ</span>
      - unexpected value "D-880WCZ"

```

```yaml
- text: D-880WCZ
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
  45  |     await bookEventPage.page.pause();
  46  |     await bookEventPage.confirmBooking.click();
  47  |     await expect(bookEventPage.bookingConfrimation).toBeVisible();
  48  |     const count = await bookEventPage.ticketsBought.textContent();
  49  |     await expect(count).toBe(booking1.ticketCount);
  50  |     await expect(bookEventPage.bookingRefNumber).toBeVisible();
  51  | 
  52  |     booking1.refNumber = (await bookEventPage.bookingRefNumber.textContent())!;
  53  |     booking1.totalCost = (await bookEventPage.totalCost.textContent())!
  54  | 
  55  |     await bookEventPage.browseMoreEventBtn.click();
  56  |     await expect(eventsPage.searchInput).toBeVisible();
  57  |     await eventsPage.searchInput.fill('Dilli');
  58  |     await eventsPage.eventTypeDropdown.selectOption({ value: 'Festival' });
  59  |     await expect(eventsPage.eventCards).toHaveCount(1);
  60  |     await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
  61  | 
  62  | 
  63  |     await expect(bookEventPage.eventTitle.first()).toBeVisible();
  64  |     booking2.title = (await bookEventPage.eventTitle.first().textContent())!;
  65  |     await bookEventPage.ticketIncrement.click();
  66  |     booking2.ticketCount = (await bookEventPage.ticketCount.textContent())!;
  67  |     await expect(booking2.ticketCount).toBe("2");
  68  |     await bookEventPage.nameInput.fill('Test User');
  69  |     await bookEventPage.emailInput.fill('testuser@abc.com');
  70  |     await bookEventPage.phoneInput.fill(`+91 89089 34030`);
  71  | 
  72  |     await bookEventPage.confirmBooking.click();
  73  |     await expect(bookEventPage.bookingConfrimation).toBeVisible();
  74  |     const count2 = await bookEventPage.ticketsBought.textContent();
  75  |     await expect(count2).toBe(booking2.ticketCount);
  76  |     await expect(bookEventPage.bookingRefNumber).toBeVisible();
  77  |     booking2.refNumber = (await bookEventPage.bookingRefNumber.textContent())!;
  78  |     booking2.totalCost = (await bookEventPage.totalCost.textContent())!
  79  | 
  80  |     await expect(booking1.title).not.toEqual(booking2.title);
  81  |     await expect(booking1.refNumber).not.toEqual(booking2.refNumber);
  82  | 
  83  |     console.log(booking1);
  84  |     console.log(booking2);
  85  | 
  86  |     await sharedComponentPage.myBookingsTab.click();
  87  |     await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  88  |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) })).toBeVisible();
  89  |     const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
  90  |     await expect(card1.getByText('confirmed')).toBeVisible();
  91  |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking1.refNumber}`) })).toBeVisible();
  92  |     const card2 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
  93  |     await expect(card2.getByText('confirmed')).toBeVisible();
  94  | 
  95  |     //Clicking on each card and validating each booking details
  96  |     await card1.locator(myBookingsPage.viewDetailsBtn).click();
> 97  |     await expect(finalBookingPage.breadcrumbBookingId).toContainText(booking1.refNumber);
      |                                                        ^ Error: expect(locator).toContainText(expected) failed
  98  |     await expect(finalBookingPage.bookingEventTitle).toContainText(booking1.title);
  99  |     await expect(finalBookingPage.bookingEmail).toContainText('testuser@abc.com');
  100 |     await expect(finalBookingPage.ticketsBooked).toContainText(booking1.ticketCount);
  101 |     await expect(finalBookingPage.totalPaid).toContainText(booking1.totalCost);
  102 |     await sharedComponentPage.myBookingsTab.click();
  103 | 
  104 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) })).toBeVisible();
  105 |     const secondBookingCard = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
  106 |     await secondBookingCard.locator(myBookingsPage.viewDetailsBtn).click();
  107 |     await expect(finalBookingPage.breadcrumbBookingId).toContainText(booking2.refNumber);
  108 |     await expect(finalBookingPage.bookingEventTitle).toContainText(booking2.title);
  109 |     await expect(finalBookingPage.bookingEmail).toContainText('testuser@abc.com');
  110 |     await expect(finalBookingPage.ticketsBooked).toContainText(booking2.ticketCount);
  111 |     await expect(finalBookingPage.totalPaid).toContainText(booking2.totalCost);
  112 | 
  113 | 
  114 | });
```