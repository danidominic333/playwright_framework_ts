# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-tests/bookingTest.spec.ts >> [1]Validate bookings from book events page using Test User1
- Location: tests/ui-tests/bookingTest.spec.ts:6:5

# Error details

```
Test timeout of 30000ms exceeded.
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
      - generic [ref=f1e24]:
        - heading "Upcoming Events" [level=1] [ref=f1e25]
        - paragraph [ref=f1e26]: Find your next unforgettable experience
      - generic [ref=f1e28]:
        - textbox "Search events, venues…" [ref=f1e30]: Hollywood Monsoon Night — Los Angeles
        - combobox [ref=f1e32] [cursor=pointer]:
          - option "All Categories"
          - option "🎙 Conference"
          - option "🎵 Concert" [selected]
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
          - img "Hollywood Monsoon Night — Los Angeles" [ref=f1e39]
          - generic [ref=f1e40]: Concert
          - generic [ref=f1e42]: Featured
        - generic [ref=f1e43]:
          - link [ref=f1e44] [cursor=pointer]:
            - /url: /events/284
            - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=f1e45]
          - generic [ref=f1e46]:
            - generic [ref=f1e47]: Sat, 11 Jul
            - generic [ref=f1e51]: Dome, NSCI SVP Stadium, Worli, Los Angeles
          - generic [ref=f1e55]:
            - generic [ref=f1e56]:
              - paragraph [ref=f1e57]: $2,500
              - generic [ref=f1e58]: 71 seats available
            - link "Book Now" [ref=f1e59] [cursor=pointer]:
              - /url: /events/284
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