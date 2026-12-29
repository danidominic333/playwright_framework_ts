# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-tests/eventsmock.spec.ts >> Verify creating a booking through the EventHub API
- Location: tests/api-tests/eventsmock.spec.ts:5:9

# Error details

```
Error: Booking request failed with status 401: Unauthorized
```

# Test source

```ts
  1  | import { test as baseTest, expect, request } from '@playwright/test';
  2  | import { ApiClient } from '../api/api-client';
  3  | import { setUpURL } from '../api/api-setup';
  4  | import apiBookingData from '../../utils/apiBookingTestData.json';
  5  | 
  6  | type BookingResponse = {
  7  |     token: string;
  8  |     bookingId: string;
  9  |     bookingReference: string;
  10 | }
  11 | 
  12 | type myAPIFixture = {
  13 |     apiClient: ApiClient;
  14 |     apiBooking: BookingResponse;
  15 | }
  16 | 
  17 | export const apiTest = baseTest.extend<myAPIFixture>({
  18 |     apiClient: async ({ }, use) => {
  19 |         const apiClient: ApiClient = await setUpURL();
  20 |         await apiClient.init();
  21 |         await use(apiClient);
  22 |         await apiClient.dispose();
  23 |     },
  24 |     apiBooking: async ({ apiClient }, use) => {
  25 |         const response = await apiClient.post('bookings', apiBookingData);
  26 |         if (!response.ok()) {
> 27 |             throw new Error(`Booking request failed with status ${response.status()}: ${response.statusText()}`);
     |                   ^ Error: Booking request failed with status 401: Unauthorized
  28 |         }
  29 |         const bookingDetails = await response.json();
  30 |         const authHeader = response.headers()['authorization'];
  31 |         const extractedtoken = authHeader?.replace(/^Bearer\s+/i, '');
  32 |         const bookingres: BookingResponse = {
  33 |             token: extractedtoken,
  34 |             bookingId: bookingDetails.data.id,
  35 |             bookingReference: bookingDetails.data.bookingRef,
  36 |         }
  37 |         await use(bookingres);
  38 |         const cancelResponse = await apiClient.delete(`bookings/${bookingres.bookingId}`);
  39 |         if (!cancelResponse.ok()) {
  40 |             throw new Error(`Booking deletion failed with status ${response.status()}: ${response.statusText()}`);
  41 |         }
  42 |     }
  43 | });
  44 | export { expect } from '@playwright/test';  
```