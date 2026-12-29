import { apiTest, expect } from "../../src/fixtures/api-fixture";
import { MyBookings } from '../../pages/mybookings.page';
import { SharedComponents } from "../../pages/sharedComponents.page";



apiTest('Verify creating a booking through the EventHub API @smoke @api', async ({ apiBooking, page }) => {
    // 1. Inject the token into storage before the app loads
    await console.log(apiBooking.token);
    await page.addInitScript((token) => {
        window.localStorage.setItem('eventhub_token', token);
    }, apiBooking.token);

    // 2. Navigate directly to the protected route
    await page.goto('https://eventhub.rahulshettyacademy.com/');

    // 3. Verify the UI opens signed in without showing the login form
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    const myBookingsPage = new MyBookings(page);
    const sharedComponentPage = new SharedComponents(page);
    await sharedComponentPage.myBookingsTab.click();
    await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${apiBooking.bookingReference}`) })).toBeVisible();
    await page.close();
});