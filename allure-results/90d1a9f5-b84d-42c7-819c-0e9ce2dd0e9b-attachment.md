# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/mybookingpage.spec.ts >> Verify mybooking api can be intercepted @regression
- Location: tests/ui-tests/mybookingpage.spec.ts:6:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('nav-bookings')

```

# Test source

```ts
  1  | import { share } from 'node:stream/iter';
  2  | import { test, expect } from '../../src/fixtures/ui-fixture';
  3  | import { POManager } from '../../pages/pomanager';
  4  | 
  5  | 
  6  | test('Verify mybooking api can be intercepted @regression', async ({ signedInPage }) => {
  7  | 
  8  |     const po = new POManager(signedInPage);
  9  |     const myBookingsPage = po.getMyBookingsPage();
  10 |     const sharedComponentPage = po.getSharedComponentPage();
  11 | 
  12 |     myBookingsPage.page.route("https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10", async (route) => {
  13 |         const response = await route.fetch();
  14 |         const responseJson = await response.json();
  15 |         const eventBody = responseJson.data[0];
  16 |         eventBody.event.title = 'Updated Event Title';
  17 |         eventBody.totalPrice = '50';
  18 |         eventBody.quantity = '5';
  19 |         responseJson.data[0] = eventBody;
  20 |         route.fulfill({
  21 |             response,
  22 |             body: responseJson
  23 |         });
  24 | 
  25 |     });
  26 | 
> 27 |     await sharedComponentPage.myBookingsTab.click();
     |                                             ^ Error: locator.click: Target page, context or browser has been closed
  28 |     await sharedComponentPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10');
  29 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`Updated Event Title`) })).toBeVisible();
  30 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`50`) })).toBeVisible();
  31 | 
  32 | })
```