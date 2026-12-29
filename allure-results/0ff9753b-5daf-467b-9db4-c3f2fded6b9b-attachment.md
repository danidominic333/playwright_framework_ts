# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/loginTest.spec.ts >> Verify login with valid credentials
- Location: tests/ui-tests/loginTest.spec.ts:19:6

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByPlaceholder('you@email.com')

```

# Test source

```ts
  1  | import { type Page, type Locator } from '@playwright/test';
  2  | 
  3  | export class LoginPage {
  4  |     readonly page: Page;
  5  |     readonly signInHeading: Locator;
  6  |     readonly usernameInput: Locator
  7  |     readonly passwordInput: Locator;
  8  |     readonly loginButton: Locator;
  9  | 
  10 |     constructor(page: Page) {
  11 |         this.page = page;
  12 |         this.signInHeading = page.getByRole('heading', { name: 'Sign in to EventHub' });
  13 |         this.usernameInput = this.page.getByPlaceholder('you@email.com');
  14 |         this.passwordInput = this.page.getByLabel('password');
  15 |         this.loginButton = this.page.getByRole('button', { name: 'Sign In' });
  16 |     }
  17 | 
  18 |     async goto() {
  19 |         // await this.page.goto(process.env.LOGIN_URL || 'https://eventhub.rahulshettyacademy.com/login');
  20 |         await this.page.goto('');
  21 |     }
  22 | 
  23 |     async loginWithCredentials() {
> 24 |         await this.usernameInput.fill(process.env.USERNAME || '');
     |                                  ^ Error: locator.fill: Target page, context or browser has been closed
  25 |         await this.passwordInput.fill(process.env.PASSWORD || '');
  26 |         await this.loginButton.click();
  27 |     }
  28 | 
  29 | }
```