import { POManager } from '../../pages/pomanager';
import { test, expect } from '../../src/fixtures/ui-fixture';
import bookingTestData from '../../utils/bookingTestData.json';

for (const [index, data] of bookingTestData.entries()) {
    test(`[${index + 1}]Validate bookings from book events page using ${data.customer.cName} @ui`, async ({ signedInPage }) => {
        const pm = new POManager(signedInPage);
        const loginPage = pm.getLoginPage();
        const homePage = pm.getHomePage();
        const bookEventPage = pm.getBookEventPage();
        const eventsPage = pm.getEventsPage();
        const myBookingsPage = pm.getMyBookingsPage();
        const finalBookingPage = pm.getFinalBookingDetailsPage();
        const sharedComponentPage = pm.getSharedComponentPage();

        await loginPage.goto("");
        await homePage.browseEventsButton.click();
        await expect(eventsPage.searchInput).toBeVisible();
        await eventsPage.searchInput.fill(data.eventTitle);
        await eventsPage.eventTypeDropdown.selectOption({ value: data.eventType });
        await eventsPage.page.waitForLoadState('networkidle');
        // await eventsPage.eventCityDropdown.selectOption({ value: data.eventCity });
        await expect(eventsPage.eventCards).toHaveCount(1);
        await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();

        await expect(eventsPage.page).toHaveURL(/\/events\/\d+/);
        await expect(bookEventPage.eventTitle.first()).toContainText(data.eventTitle);
        await expect(bookEventPage.ticketCount).toHaveText("1");
        const tickets = Number(data.noOfTickets);
        for (let n = 1; n < tickets; n++) {
            await bookEventPage.ticketIncrement.click();
            await bookEventPage.page.waitForLoadState('domcontentloaded');
        }
        await bookEventPage.nameInput.fill(data.customer.cName);
        await bookEventPage.emailInput.fill(data.customer.cEmail);
        await bookEventPage.phoneInput.fill(data.customer.cPhone);

        await bookEventPage.confirmBooking.click();
        await expect(bookEventPage.bookingConfrimation).toBeVisible();
        const count = await bookEventPage.ticketsBought.textContent();
        await expect(count).toBe(data.noOfTickets);
        await expect(bookEventPage.bookingRefNumber).toBeVisible();

        data.referenceNo = (await bookEventPage.bookingRefNumber.textContent())!;
        data.totalCost = (await bookEventPage.totalCost.textContent())!

        await bookEventPage.browseMoreEventBtn.click();
        await expect(eventsPage.searchInput).toBeVisible();


        await sharedComponentPage.myBookingsTab.click();
        await expect(myBookingsPage.bookingCards.first()).toBeVisible();
        await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) })).toBeVisible();
        const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) });
        await expect(card1.getByText('confirmed')).toBeVisible();

        //Clicking on each card and validating each booking details
        await card1.locator(myBookingsPage.viewDetailsBtn).click();
        await expect(finalBookingPage.breadcrumbBookingId).toContainText(data.referenceNo);
        await expect(finalBookingPage.bookingEventTitle).toContainText(data.eventTitle);
        await expect(finalBookingPage.bookingEmail).toContainText(data.customer.cEmail);
        await expect(finalBookingPage.ticketsBooked).toContainText(data.noOfTickets);
        await expect(finalBookingPage.totalPaid).toContainText(data.totalCost);
        await finalBookingPage.checkRefundEligibility();
        await expect(finalBookingPage.refundResult).toContainText(data.refund);
        await finalBookingPage.cancelBooking();
        await expect(myBookingsPage.page).toHaveURL(/bookings$/);
        await expect(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${data.referenceNo}`) })).not.toBeVisible();
    });
}
