# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/mybookingpage.spec.ts >> Verify mybooking api can be intercepted
- Location: tests/ui-tests/mybookingpage.spec.ts:5:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
=========================== logs ===========================
waiting for response "https://api.eventhub.rahulshettyacademy.com/api/b…"
============================================================
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [active] [ref=e13] [cursor=pointer]:
          - /url: ""
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "danidominic@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e24]:
        - generic [ref=e25]:
          - heading "My Bookings" [level=1] [ref=e26]
          - paragraph [ref=e27]: View and manage all your ticket bookings
        - generic [ref=e28]:
          - button "Clear all bookings" [ref=e29] [cursor=pointer]
          - paragraph [ref=e30]: Do this often for clean test data.
      - generic [ref=e31]:
        - heading "Couldn't load bookings" [level=3] [ref=e35]
        - paragraph [ref=e36]: Failed to connect to the server. Please try again.
        - button "Retry" [ref=e38] [cursor=pointer]
  - contentinfo [ref=e39]:
    - generic [ref=e40]:
      - generic [ref=e41]:
        - generic [ref=e42]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e43]
          - paragraph [ref=e44]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e45]:
          - heading "Popular Courses" [level=3] [ref=e46]
          - list [ref=e47]:
            - listitem [ref=e48]:
              - link "Selenium WebDriver with Java" [ref=e49] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e50]:
              - link "Playwright with JavaScript" [ref=e51] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e52]:
              - link "RestAssured API Testing" [ref=e53] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e54]:
              - link "Cypress End-to-End Testing" [ref=e55] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e56]:
              - link "Appium Mobile Testing" [ref=e57] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=e58]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e59]
          - paragraph [ref=e60]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e61] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=e62]:
          - heading "EventHub Practice App" [level=3] [ref=e63]
          - list [ref=e64]:
            - listitem [ref=e65]:
              - link "Browse Events" [ref=e66] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e67]:
              - link "My Bookings" [ref=e68] [cursor=pointer]:
                - /url: ""
            - listitem [ref=e69]:
              - link "Manage Events" [ref=e70] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e71]:
              - link "API Documentation" [ref=e72] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e73]:
        - paragraph [ref=e74]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e75]:
          - link "rahulshettyacademy.com →" [ref=e76] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=e77] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=e78]
```

# Test source

```ts
  1  | import { share } from 'node:stream/iter';
  2  | import { test, expect } from '../../src/fixtures/ui-fixture';
  3  | 
  4  | 
  5  | test.only('Verify mybooking api can be intercepted', async ({ myBookingsPage, sharedComponentPage }) => {
  6  | 
  7  |     myBookingsPage.page.route("https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10", async route => {
  8  |         const response = await route.fetch();
  9  |         const responseJson = await response.json();
  10 |         const eventBody = responseJson.data[0];
  11 |         eventBody.event.title = 'Updated Event Title';
  12 |         eventBody.totalPrice = '50';
  13 |         eventBody.quantity = '5';
  14 |         responseJson.data[0] = eventBody;
  15 |         console.log(responseJson);
  16 |         route.fulfill({
  17 |             response,
  18 |             body: responseJson
  19 |         });
  20 | 
  21 |     });
  22 | 
  23 |     await sharedComponentPage.myBookingsTab.click();
> 24 |     await sharedComponentPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10');
     |                                    ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  25 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`Updated Event Title`) })).toBeVisible();
  26 |     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`50`) })).toBeVisible();
  27 | 
  28 | })
```