# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/homepage.spec.ts >> Verify /GET events api can be intercepted and send back mocked response
- Location: tests/ui-tests/homepage.spec.ts:10:6

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByTestId('event-card')
Expected: 4
Received: 0

Call log:
  - Expect "toHaveCount" getByTestId('event-card') with timeout 5000ms
  - waiting for getByTestId('event-card')
    2 × locator resolved to 0 elements
      - unexpected value "0"
  - Test ended.

```

# Test source

```ts
  1  | import { test, expect } from '../../src/fixtures/ui-fixture';
  2  | import * as path from 'path';
  3  | import { readFileSync } from 'fs';
  4  | 
  5  | const mockDataPath = path.join(__dirname, '../../src/data/api-data/events-mock.json');
  6  | const mockData = readFileSync(mockDataPath, 'utf-8');
  7  | const data = JSON.parse(mockData);
  8  | 
  9  | 
  10 | test.only('Verify /GET events api can be intercepted and send back mocked response', async ({ homePage, eventsPage }) => {
  11 | 
  12 |     homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12', async route => {
  13 |         const response = await route.fetch();
  14 |         await route.fulfill({ response, json: data })
  15 |     });
  16 | 
  17 |     await homePage.browseEventsButton.click();
  18 |     await expect(eventsPage.searchInput).toBeVisible();
> 19 |     expect(eventsPage.eventCards).toHaveCount(4);
     |                                   ^ Error: expect(locator).toHaveCount(expected) failed
  20 | 
  21 | });
```