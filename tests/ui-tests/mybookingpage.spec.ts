// import { test, expect } from '../../src/fixtures/ui-fixture';
// import { POManager } from '../../pages/pomanager';


// test('Verify mybooking api can be intercepted @regression', async ({ signedInPage }) => {

//     const po = new POManager(signedInPage);
//     const myBookingsPage = po.getMyBookingsPage();
//     const sharedComponentPage = po.getSharedComponentPage();

//     myBookingsPage.page.route("https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10", async (route) => {
//         const response = await route.fetch();
//         const responseJson = await response.json();
//         const eventBody = responseJson.data[0];
//         eventBody.event.title = 'Updated Event Title';
//         eventBody.totalPrice = '50';
//         eventBody.quantity = '5';
//         responseJson.data[0] = eventBody;
//         route.fulfill({
//             response,
//             body: responseJson
//         });

//     });

//     await sharedComponentPage.myBookingsTab.click();
//     await sharedComponentPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10');
//     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`Updated Event Title`) })).toBeVisible();
//     await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`50`) })).toBeVisible();

// })