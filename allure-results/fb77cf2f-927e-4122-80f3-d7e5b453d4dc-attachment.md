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

```

```yaml
- heading "Checking your browser before accessing the website. Click here" [level=1]:
  - text: Checking your browser before accessing the website.
  - link "Click here":
    - /url: https://nce.secureshieldoffer.com/?kw=apix07-rahulshetty.com&s1=apix07-rahulshetty.com&s2=HPJF4CFSCR343NU71Z23SNRV&s3=wd&s4=mf_47163e7b-392f-44b2-bdb2-0444393b8f41&s5=code
- link "Click to continue":
  - /url: https://nce.secureshieldoffer.com/?kw=apix07-rahulshetty.com&s1=apix07-rahulshetty.com&s2=HPJF4CFSCR343NU71Z23SNRV&s3=wd&s4=mf_47163e7b-392f-44b2-bdb2-0444393b8f41&s5=click
- link "Click here":
  - /url: https://nce.secureshieldoffer.com/?kw=apix07-rahulshetty.com&s1=apix07-rahulshetty.com&s2=HPJF4CFSCR343NU71Z23SNRV&s3=wd&s4=mf_47163e7b-392f-44b2-bdb2-0444393b8f41&s5=code
- text: "Match ID: mf_47163e7b-392f-44b2-bdb2-0444393b8f41"
- link "Click here":
  - /url: https://nce.secureshieldoffer.com/?kw=apix07-rahulshetty.com&s1=apix07-rahulshetty.com&s2=HPJF4CFSCR343NU71Z23SNRV&s3=wd&s4=mf_47163e7b-392f-44b2-bdb2-0444393b8f41&s5=code
```

# Test source

```ts
  1  | import { apiTest, expect } from "../../src/fixtures/api-fixture";
  2  | 
  3  | 
  4  | 
  5  | apiTest.only('Verify creating a booking through the EventHub API', async ({ apiBooking, page }) => {
  6  |     // 1. Inject the token into storage before the app loads
  7  |     await page.addInitScript((token) => {
  8  |         window.localStorage.setItem('eventhub_token', token);
  9  |     }, apiBooking.token);
  10 | 
  11 |     // 2. Navigate directly to the protected route
  12 |     await page.goto('bookings');
  13 | 
  14 |     // 3. Verify the UI opens signed in without showing the login form
> 15 |     await expect(page.getByRole('button', { name: 'Log out' })).toBeVisible();
     |                                                                 ^ Error: expect(locator).toBeVisible() failed
  16 | });
```