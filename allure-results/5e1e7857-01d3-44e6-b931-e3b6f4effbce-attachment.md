# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-tests/eventsmock.spec.ts >> Verify creating a booking through the EventHub API
- Location: tests/api-tests/eventsmock.spec.ts:5:9

# Error details

```
Error: apiRequestContext.post: getaddrinfo ENOTFOUND rahulshetty.com
Call log:
  - → POST https://rahulshetty.com/$%7BAPP_URL%7D/login
    - user-agent: Playwright/1.66.0 (arm64; macOS 15.6) node/26.15
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - Content-Type: application/json
    - content-length: 56

```

# Test source

```ts
  1  | import { ApiClient, ApiClientOptions } from "./api-client"
  2  | import { request } from '@playwright/test';
  3  | 
  4  | 
  5  | 
  6  | export const setUpURL = async (): Promise<ApiClient> => {
  7  |     const apiContext = await request.newContext();
> 8  |     const access_token = await apiContext.post(`${process.env.LOGIN_URL}`, {
     |                                           ^ Error: apiRequestContext.post: getaddrinfo ENOTFOUND rahulshetty.com
  9  |         data: {
  10 |             email: `${process.env.USERNAME}`,
  11 |             password: `${process.env.PASSWORD}`
  12 |         },
  13 |         headers: {
  14 |             'Content-Type': 'application/json',
  15 |         }
  16 |     });
  17 | 
  18 |     const apiConfig: ApiClientOptions = {
  19 |         baseURL: process.env.API_BASEPATH || '',
  20 |         extraHTTPHeaders: {
  21 |             Authorization: `${access_token}`,
  22 |         }
  23 |     }
  24 |     const apiClient = new ApiClient(apiConfig);
  25 |     return apiClient;
  26 | }
```