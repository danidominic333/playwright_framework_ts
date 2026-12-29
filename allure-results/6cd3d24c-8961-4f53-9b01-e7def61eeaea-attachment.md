# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-tests/eventsmock.spec.ts >> Verify creating a booking through the EventHub API
- Location: tests/api-tests/eventsmock.spec.ts:5:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Log out' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'Log out' }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Log out' })
    3 × waiting for "https://eventhub.rahulshettyacademy.com/login" navigation to finish...
      - navigated to "https://eventhub.rahulshettyacademy.com/login"
    - waiting for "https://eventhub.rahulshettyacademy.com/login" navigation to finish...

```

```yaml
- status "Loading"
- alert
```

# Test source

```ts
  1  | import { apiTest, expect } from "../../src/fixtures/api-fixture";
  2  | 
  3  | 
  4  | 
  5  | apiTest.only('Verify creating a booking through the EventHub API', async ({ apiBooking, page }) => {
  6  |     // 1. Inject the token into storage before the app loads
  7  |     await console.log(apiBooking.token);
  8  |     await page.addInitScript((token) => {
  9  |         window.localStorage.setItem('eventhub_token', token);
  10 |     }, apiBooking.token);
  11 | 
  12 |     // 2. Navigate directly to the protected route
  13 |     await page.goto('https://eventhub.rahulshettyacademy.com/');
  14 | 
  15 |     // 3. Verify the UI opens signed in without showing the login form
> 16 |     await expect(page.getByRole('button', { name: 'Log out' })).toBeVisible();
     |                                                                 ^ Error: expect(locator).toBeVisible() failed
  17 | });
```