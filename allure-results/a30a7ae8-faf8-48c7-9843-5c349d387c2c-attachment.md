# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/eventsTest.spec.ts >> Verify Events page search and filter works as expected
- Location: tests/ui-tests/eventsTest.spec.ts:6:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.selectOption: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('combobox').filter({ has: locator('option').filter({ hasText: 'All Categories' }) })
    - locator resolved to <select class="↵          w-full px-3 py-2 rounded-lg border text-sm text-gray-900 bg-white↵          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent↵          transition-colors duration-150 appearance-none cursor-pointer↵          border-gray-300 hover:border-gray-400↵        ">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    48 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms
    - waiting for element to be visible and enabled

```

# Page snapshot

```yaml
- generic [ref=f1e1]:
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
      - generic [ref=f1e24]:
        - heading "Upcoming Events" [level=1] [ref=f1e25]
        - paragraph [ref=f1e26]: Find your next unforgettable experience
      - generic [ref=f1e28]:
        - textbox "Search events, venues…" [ref=f1e30]: World
        - combobox [active] [ref=f1e32] [cursor=pointer]:
          - option "All Categories" [selected]
          - option "🎙 Conference"
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival"
        - combobox [ref=f1e34] [cursor=pointer]:
          - option "All Cities" [selected]
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad"
          - option "Chennai"
          - option "Pune"
        - button "Clear filters" [ref=f1e35] [cursor=pointer]
      - article [ref=f1e37]:
        - generic [ref=f1e38]:
          - img "World Tech Summit" [ref=f1e39]
          - generic [ref=f1e40]: Conference
          - generic [ref=f1e42]: Featured
        - generic [ref=f1e43]:
          - link [ref=f1e44] [cursor=pointer]:
            - /url: /events/283
            - heading "World Tech Summit" [level=3] [ref=f1e45]
          - generic [ref=f1e46]:
            - generic [ref=f1e47]: Sat, 18 Apr
            - generic [ref=f1e51]: Hyderabad, Hitech city, Hyderabad
          - generic [ref=f1e55]:
            - generic [ref=f1e56]:
              - paragraph [ref=f1e57]: $1,500
              - generic [ref=f1e58]: 8 seats left!
            - link "Book Now" [ref=f1e59] [cursor=pointer]:
              - /url: /events/283
      - link [ref=f1e61] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=f1e62]
  - contentinfo [ref=f1e65]:
    - generic [ref=f1e66]:
      - generic [ref=f1e67]:
        - generic [ref=f1e68]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e69]
          - paragraph [ref=f1e70]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e71]:
          - heading "Popular Courses" [level=3] [ref=f1e72]
          - list [ref=f1e73]:
            - listitem [ref=f1e74]:
              - link "Selenium WebDriver with Java" [ref=f1e75] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e76]:
              - link "Playwright with JavaScript" [ref=f1e77] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e78]:
              - link "RestAssured API Testing" [ref=f1e79] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e80]:
              - link "Cypress End-to-End Testing" [ref=f1e81] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=f1e82]:
              - link "Appium Mobile Testing" [ref=f1e83] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=f1e84]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e85]
          - paragraph [ref=f1e86]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e87] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=f1e88]:
          - heading "EventHub Practice App" [level=3] [ref=f1e89]
          - list [ref=f1e90]:
            - listitem [ref=f1e91]:
              - link "Browse Events" [ref=f1e92] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e93]:
              - link "My Bookings" [ref=f1e94] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e95]:
              - link "Manage Events" [ref=f1e96] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e97]:
              - link "API Documentation" [ref=f1e98] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e99]:
        - paragraph [ref=f1e100]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e101]:
          - link "rahulshettyacademy.com →" [ref=f1e102] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=f1e103] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=f1e104]
```

# Test source

```ts
  1  | import { type Locator, type Page } from '@playwright/test';
  2  | 
  3  | export class EventsPage {
  4  |     readonly page: Page;
  5  |     readonly eventsHeading: Locator;
  6  |     readonly searchInput: Locator;
  7  |     readonly generalDropdown: Locator;
  8  |     readonly eventTypeDropdown: Locator;
  9  |     readonly eventCityDropdown: Locator;
  10 |     readonly eventCards: Locator;
  11 |     readonly eventCardTitles: Locator;
  12 |     readonly eventCardSeatsLeft: Locator;
  13 |     readonly eventPrice: Locator;
  14 |     readonly bookNowButton: Locator;
  15 |     readonly clearButton: Locator;
  16 | 
  17 |     constructor(page: Page) {
  18 |         this.page = page;
  19 |         this.eventsHeading = page.getByRole('heading', { name: 'Upcoming Events' });
  20 |         this.searchInput = page.getByPlaceholder('Search events, venues…');
  21 |         this.generalDropdown = page.getByRole('combobox');
  22 |         this.eventTypeDropdown = this.generalDropdown.filter({ has: this.page.locator('option', { hasText: 'All Categories' }) });
  23 |         this.eventCityDropdown = this.generalDropdown.filter({ has: this.page.locator('option', { hasText: 'All Cities' }) });
  24 |         this.eventCards = page.getByTestId('event-card');
  25 |         this.eventCardTitles = this.page.locator('a>h3');
  26 |         this.eventPrice = this.page.locator('div:has(+ button#book-now-btn)>p');
  27 |         this.eventCardSeatsLeft = this.page.locator('div:has(+ button#book-now-btn)>span');
  28 |         this.bookNowButton = page.getByTestId('book-now-btn');
  29 |         this.clearButton = page.getByRole('button', { name: 'Clear filters' });
  30 |     }
  31 | 
  32 |     async searchEvent(eventName: string, eventType?: string, eventCity?: string): Promise<Locator> {
  33 |         console.log(eventCity, eventType);
  34 |         await this.searchInput.fill(eventName);
  35 |         if (eventType) {
  36 |             await this.eventTypeDropdown.click();
> 37 |             await this.eventTypeDropdown.selectOption({ label: eventType });
     |                                          ^ Error: locator.selectOption: Target page, context or browser has been closed
  38 |         }
  39 |         if (eventCity) {
  40 |             await this.eventCityDropdown.click();
  41 |             await this.eventCityDropdown.selectOption({ label: eventCity });
  42 |         }
  43 |         await this.searchInput.press('Enter');
  44 |         const cards = await this.getEventCard();
  45 |         return cards[0];
  46 |     }
  47 | 
  48 |     async getEventCard(): Promise<Locator[]> {
  49 |         return this.eventCards.all();
  50 |     }
  51 | 
  52 | }
  53 | 
```