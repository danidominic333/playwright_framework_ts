"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ui_fixture_1 = require("../../src/fixtures/ui-fixture");
(0, ui_fixture_1.test)('Validate multiple bookings from book events page', async ({ homePage, eventsPage, bookEventPage, sharedComponentPage, myBookingsPage, finalBookingPage }) => {
    // 1. Initialize objects inside the test scope so they aren't undefined at runtime
    const booking1 = {
        title: '',
        ticketCount: '',
        status: 'confirmed',
        refNumber: '',
        totalCost: ''
    };
    const booking2 = {
        title: '',
        ticketCount: '',
        status: 'confirmed',
        refNumber: '',
        totalCost: ''
    };
    await homePage.browseEventsButton.click();
    await (0, ui_fixture_1.expect)(eventsPage.searchInput).toBeVisible();
    await eventsPage.searchInput.fill('World');
    await eventsPage.eventTypeDropdown.selectOption({ value: 'Conference' });
    await eventsPage.eventCityDropdown.selectOption({ value: 'Hyderabad' });
    await (0, ui_fixture_1.expect)(eventsPage.eventCards).toHaveCount(1);
    await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
    await (0, ui_fixture_1.expect)(eventsPage.page).toHaveURL(/\/events\/\d+/);
    await (0, ui_fixture_1.expect)(bookEventPage.eventTitle.first()).toContainText('World');
    booking1.title = (await bookEventPage.eventTitle.first().textContent());
    booking1.ticketCount = (await bookEventPage.ticketCount.textContent());
    await (0, ui_fixture_1.expect)(booking1.ticketCount).toBe("1");
    await bookEventPage.nameInput.fill('Test User');
    await bookEventPage.emailInput.fill('testuser@abc.com');
    await bookEventPage.phoneInput.fill(`+91 89089 34030`);
    await bookEventPage.confirmBooking.click();
    await (0, ui_fixture_1.expect)(bookEventPage.bookingConfrimation).toBeVisible();
    const count = await bookEventPage.ticketsBought.textContent();
    await (0, ui_fixture_1.expect)(count).toBe(booking1.ticketCount);
    await (0, ui_fixture_1.expect)(bookEventPage.bookingRefNumber).toBeVisible();
    booking1.refNumber = (await bookEventPage.bookingRefNumber.textContent());
    booking1.totalCost = (await bookEventPage.totalCost.textContent());
    await bookEventPage.browseMoreEventBtn.click();
    await (0, ui_fixture_1.expect)(eventsPage.searchInput).toBeVisible();
    await eventsPage.searchInput.fill('Dilli');
    await eventsPage.eventTypeDropdown.selectOption({ value: 'Festival' });
    await (0, ui_fixture_1.expect)(eventsPage.eventCards).toHaveCount(1);
    await eventsPage.eventCards.first().locator(eventsPage.bookNowButton).click();
    await (0, ui_fixture_1.expect)(bookEventPage.eventTitle.first()).toContainText('Dilli');
    booking2.title = (await bookEventPage.eventTitle.first().textContent());
    await bookEventPage.ticketIncrement.click();
    booking2.ticketCount = (await bookEventPage.ticketCount.textContent());
    await (0, ui_fixture_1.expect)(booking2.ticketCount).toBe("2");
    await bookEventPage.nameInput.fill('Test User');
    await bookEventPage.emailInput.fill('testuser@abc.com');
    await bookEventPage.phoneInput.fill(`+91 89089 34030`);
    await bookEventPage.confirmBooking.click();
    await (0, ui_fixture_1.expect)(bookEventPage.bookingConfrimation).toBeVisible();
    const count2 = await bookEventPage.ticketsBought.textContent();
    await (0, ui_fixture_1.expect)(count2).toBe(booking2.ticketCount);
    await (0, ui_fixture_1.expect)(bookEventPage.bookingRefNumber).toBeVisible();
    booking2.refNumber = (await bookEventPage.bookingRefNumber.textContent());
    booking2.totalCost = (await bookEventPage.totalCost.textContent());
    await (0, ui_fixture_1.expect)(booking1.title).not.toEqual(booking2.title);
    await (0, ui_fixture_1.expect)(booking1.refNumber).not.toEqual(booking2.refNumber);
    console.log(booking1);
    console.log(booking2);
    await sharedComponentPage.myBookingsTab.click();
    await (0, ui_fixture_1.expect)(myBookingsPage.bookingCards.first()).toBeVisible();
    await (0, ui_fixture_1.expect)(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking1.refNumber}`) })).toBeVisible();
    const card1 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking1.refNumber}`) });
    await (0, ui_fixture_1.expect)(card1.getByText('confirmed')).toBeVisible();
    await (0, ui_fixture_1.expect)(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) })).toBeVisible();
    const card2 = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
    await (0, ui_fixture_1.expect)(card2.getByText('confirmed')).toBeVisible();
    //Clicking on each card and validating each booking details
    await card1.locator(myBookingsPage.viewDetailsBtn).click();
    await (0, ui_fixture_1.expect)(finalBookingPage.breadcrumbBookingId).toContainText(booking1.refNumber);
    await (0, ui_fixture_1.expect)(finalBookingPage.bookingEventTitle).toContainText(booking1.title);
    await (0, ui_fixture_1.expect)(finalBookingPage.bookingEmail).toContainText('testuser@abc.com');
    await (0, ui_fixture_1.expect)(finalBookingPage.ticketsBooked).toContainText(booking1.ticketCount);
    await (0, ui_fixture_1.expect)(finalBookingPage.totalPaid).toContainText(booking1.totalCost);
    await sharedComponentPage.myBookingsTab.click();
    await (0, ui_fixture_1.expect)(myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) })).toBeVisible();
    const secondBookingCard = myBookingsPage.bookingCards.filter({ has: myBookingsPage.page.getByText(`${booking2.refNumber}`) });
    await secondBookingCard.locator(myBookingsPage.viewDetailsBtn).click();
    await (0, ui_fixture_1.expect)(finalBookingPage.breadcrumbBookingId).toContainText(booking2.refNumber);
    await (0, ui_fixture_1.expect)(finalBookingPage.bookingEventTitle).toContainText(booking2.title);
    await (0, ui_fixture_1.expect)(finalBookingPage.bookingEmail).toContainText('testuser@abc.com');
    await (0, ui_fixture_1.expect)(finalBookingPage.ticketsBooked).toContainText(booking2.ticketCount);
    await (0, ui_fixture_1.expect)(finalBookingPage.totalPaid).toContainText(booking2.totalCost);
});
//# sourceMappingURL=bookeventpage.spec.js.map