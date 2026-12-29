"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const iter_1 = require("node:stream/iter");
const ui_fixture_1 = require("../../src/fixtures/ui-fixture");
ui_fixture_1.test.only('Verify mybooking api can be intercepted', async ({ myBookingsPage, sharedComponentPage }) => {
    myBookingsPage.page.route("https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10", async (route) => {
        const response = await route.fetch();
        const responseJson = await response.json();
        const eventBody = responseJson.data[0];
        eventBody.event.title = 'Updated Event Title';
        eventBody.totalPrice = '50';
        eventBody.quantity = '5';
        responseJson.data[0] = eventBody;
        route.fulfill({
            response,
            body: responseJson
        });
    });
    await sharedComponentPage.myBookingsTab.click();
    await sharedComponentPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10');
    await (0, ui_fixture_1.expect)(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`Updated Event Title`) })).toBeVisible();
    await (0, ui_fixture_1.expect)(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`50`) })).toBeVisible();
});
//# sourceMappingURL=mybookingpage.spec.js.map