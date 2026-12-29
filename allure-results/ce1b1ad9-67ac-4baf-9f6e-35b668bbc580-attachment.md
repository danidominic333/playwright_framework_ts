# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookingTest.spec.ts >> [1]Validate bookings from book events page using Test User1
- Location: tests/ui-tests/bookingTest.spec.ts:6:5

# Error details

```
TypeError: received is not iterable
```

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('refund-result').locator('span > strong')

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e4]:
      - link "EventHub" [ref=f1e5] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e10]:
        - link "Home" [ref=f1e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=f1e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=f1e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=f1e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=f1e16] [cursor=pointer]
        - generic [ref=f1e19]:
          - generic "danidominic@gmail.com" [ref=f1e20]
          - button "Logout" [ref=f1e21] [cursor=pointer]
  - main [ref=f1e22]:
    - generic [ref=f1e23]:
      - navigation [ref=f1e24]:
        - link "My Bookings" [ref=f1e25] [cursor=pointer]:
          - /url: /bookings
        - generic [ref=f1e26]: /
        - generic [ref=f1e27]: H-ULWYCR
      - generic [ref=f1e28]:
        - generic [ref=f1e29]:
          - generic [ref=f1e30]:
            - generic [ref=f1e31]: H-ULWYCR
            - generic [ref=f1e32]: confirmed
          - heading "Hollywood Monsoon Night — Los Angeles" [level=1] [ref=f1e33]
        - button "Cancel Booking" [ref=f1e34] [cursor=pointer]
      - generic [ref=f1e35]:
        - generic [ref=f1e36]:
          - heading "Event Details" [level=2] [ref=f1e37]
          - generic [ref=f1e38]:
            - generic [ref=f1e39]:
              - generic [ref=f1e40]: Event
              - generic [ref=f1e41]: Hollywood Monsoon Night — Los Angeles
            - generic [ref=f1e42]:
              - generic [ref=f1e43]: Category
              - generic [ref=f1e44]: Concert
            - generic [ref=f1e45]:
              - generic [ref=f1e46]: Date
              - generic [ref=f1e47]: Saturday, 11 July 2026
            - generic [ref=f1e48]:
              - generic [ref=f1e49]: Venue
              - generic [ref=f1e50]: Dome, NSCI SVP Stadium, Worli
            - generic [ref=f1e51]:
              - generic [ref=f1e52]: City
              - generic [ref=f1e53]: Los Angeles
        - generic [ref=f1e54]:
          - heading "Customer Details" [level=2] [ref=f1e55]
          - generic [ref=f1e56]:
            - generic [ref=f1e57]:
              - generic [ref=f1e58]: Name
              - generic [ref=f1e59]: Test User1
            - generic [ref=f1e60]:
              - generic [ref=f1e61]: Email
              - generic [ref=f1e62]: testuser1@abc.com
            - generic [ref=f1e63]:
              - generic [ref=f1e64]: Phone
              - generic [ref=f1e65]: +91 89089 34030
        - generic [ref=f1e66]:
          - heading "Payment Summary" [level=2] [ref=f1e67]
          - generic [ref=f1e68]:
            - generic [ref=f1e69]:
              - generic [ref=f1e70]: Tickets
              - generic [ref=f1e71]: "1"
            - generic [ref=f1e72]:
              - generic [ref=f1e73]: Price per ticket
              - generic [ref=f1e74]: $2,500
            - generic [ref=f1e75]:
              - generic [ref=f1e76]: Total Paid
              - generic [ref=f1e77]: $2,500
        - generic [ref=f1e78]:
          - heading "Refund" [level=2] [ref=f1e79]
          - generic [ref=f1e80]:
            - status "Loading" [ref=f1e81]
            - generic [ref=f1e82]: Checking your refund eligibility…
        - generic [ref=f1e83]:
          - heading "Booking Information" [level=2] [ref=f1e84]
          - generic [ref=f1e85]:
            - generic [ref=f1e86]:
              - generic [ref=f1e87]: Booked on
              - generic [ref=f1e88]: Tuesday, 29 December 2026
            - generic [ref=f1e89]:
              - generic [ref=f1e90]: Booking ID
              - generic [ref=f1e91]: "#125180"
      - link [ref=f1e93] [cursor=pointer]:
        - /url: /bookings
        - button "← Back to My Bookings" [ref=f1e94]
  - contentinfo [ref=f1e95]:
    - generic [ref=f1e96]:
      - generic [ref=f1e97]:
        - generic [ref=f1e98]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e99]
          - paragraph [ref=f1e100]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e101]:
          - heading "Popular Courses" [level=3] [ref=f1e102]
          - list [ref=f1e103]:
            - listitem [ref=f1e104]:
              - link "Selenium WebDriver with Java" [ref=f1e105] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e106]:
              - link "Playwright with JavaScript" [ref=f1e107] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e108]:
              - link "RestAssured API Testing" [ref=f1e109] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e110]:
              - link "Cypress End-to-End Testing" [ref=f1e111] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e112]:
              - link "Appium Mobile Testing" [ref=f1e113] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e114]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e115]
          - paragraph [ref=f1e116]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e117] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e118]:
          - heading "EventHub Practice App" [level=3] [ref=f1e119]
          - list [ref=f1e120]:
            - listitem [ref=f1e121]:
              - link "Browse Events" [ref=f1e122] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e123]:
              - link "My Bookings" [ref=f1e124] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e125]:
              - link "Manage Events" [ref=f1e126] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e127]:
              - link "API Documentation" [ref=f1e128] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e129]:
        - paragraph [ref=f1e130]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e131]:
          - link "rahulshettyacademy.com →" [ref=f1e132] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e133] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e134]
```

# Test source

```ts
  1  | import { type Page, Locator } from '@playwright/test';
  2  | 
  3  | export class FinalBookingDetails {
  4  |     readonly page: Page;
  5  | 
  6  |     readonly breadcrumbBookingId: Locator;
  7  |     readonly bookingRefId: Locator;
  8  |     readonly bookingStatus: Locator;
  9  |     readonly bookingEventTitle: Locator;
  10 | 
  11 |     //Customer details
  12 |     readonly bookingEmail: Locator;
  13 | 
  14 |     //Payment Summary
  15 |     readonly ticketsBooked: Locator;
  16 |     readonly ppTicket: Locator;
  17 |     readonly totalPaid: Locator;
  18 |     //refund
  19 |     readonly refundLink: Locator;
  20 |     readonly refundResult: Locator;
  21 |     readonly refundSpinner: Locator;
  22 |     //cancel btn
  23 |     readonly cancelBookingBtn: Locator;
  24 |     readonly cancelConfirmBtn: Locator;
  25 |     readonly cancelPopUp: Locator;
  26 |     readonly cancelSuccessMsg: Locator;
  27 | 
  28 | 
  29 |     constructor(page: Page) {
  30 |         this.page = page;
  31 |         this.breadcrumbBookingId = this.page.locator('nav a~span.text-gray-900');
  32 |         this.bookingRefId = this.page.locator('text-indigo-600').filter({ has: this.page.locator('.bg-emerald-100') });
  33 |         this.bookingEventTitle = this.page.locator('div:has(> span:has-text("confirmed")) + h1');
  34 |         this.bookingStatus = this.page.locator('.bg-emerald-100');
  35 |         this.bookingEmail = this.page.locator('span:text-is("Email") + span');
  36 |         this.ticketsBooked = this.page.locator('span:text-is("Tickets") + span');
  37 |         this.totalPaid = this.page.locator('span:text-is("Total Paid") + span');
  38 |         this.ppTicket = this.page.locator('span:text-is("Price per ticket") + span');
  39 |         this.refundLink = this.page.getByTestId('check-refund-btn');
  40 |         this.refundResult = this.page.getByTestId('refund-result').locator('span > strong');
  41 |         this.refundSpinner = this.page.getByLabel("Loading");
  42 |         this.cancelBookingBtn = this.page.getByRole('button', { name: 'Cancel Booking' });
  43 |         this.cancelConfirmBtn = this.page.getByTestId('confirm-dialog-yes');
  44 |         this.cancelPopUp = this.page.getByRole('dialog');
  45 |         this.cancelSuccessMsg = this.page.getByText('Booking cancelled successfully');
  46 |     }
  47 | 
  48 |     async checkRefundEligibility(): Promise<string> {
  49 |         await this.refundLink.click();
  50 |         await this.refundSpinner.isVisible();
  51 |         await this.refundResult.isVisible();
> 52 |         return await this.refundResult.textContent();
     |                                        ^ Error: locator.textContent: Target page, context or browser has been closed
  53 |     }
  54 | 
  55 |     async cancelBooking() {
  56 |         await this.cancelBookingBtn.click();
  57 |         await this.cancelPopUp.isVisible();
  58 |         await this.cancelConfirmBtn.click();
  59 |         await this.cancelSuccessMsg.isVisible();
  60 |         await this.cancelSuccessMsg.isHidden();
  61 | 
  62 |     }
  63 | }
```