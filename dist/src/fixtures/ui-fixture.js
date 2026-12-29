"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expect = exports.test = void 0;
const test_1 = require("@playwright/test");
const login_page_1 = require("../../src/pom/login.page");
const home_page_1 = require("../../src/pom/home.page");
const events_page_1 = require("../../src/pom/events.page");
const bookevent_page_1 = require("../pom/bookevent.page");
const sharedComponents_page_1 = require("../pom/sharedComponents.page");
const mybookings_page_1 = require("../pom/mybookings.page");
const finalBookingDetails_page_1 = require("../pom/finalBookingDetails.page");
exports.test = test_1.test.extend({
    loginPage: async ({ page }, use) => {
        const loginPage = new login_page_1.LoginPage(page);
        await loginPage.goto();
        await loginPage.loginWithCredentials();
        await use(loginPage);
    },
    homePage: async ({ loginPage }, use) => {
        const homePage = new home_page_1.HomePage(loginPage.page);
        await use(homePage);
    },
    eventsPage: async ({ loginPage }, use) => {
        const eventsPage = new events_page_1.EventsPage(loginPage.page);
        await use(eventsPage);
    },
    bookEventPage: async ({ loginPage }, use) => {
        const bookEventPage = new bookevent_page_1.BookEventPage(loginPage.page);
        await use(bookEventPage);
    },
    sharedComponentPage: async ({ loginPage }, use) => {
        const sharedComponentPage = new sharedComponents_page_1.SharedComponents(loginPage.page);
        await use(sharedComponentPage);
    },
    myBookingsPage: async ({ loginPage }, use) => {
        const myBookingsPage = new mybookings_page_1.MyBookings(loginPage.page);
        await use(myBookingsPage);
    },
    finalBookingPage: async ({ loginPage }, use) => {
        const finalBookingPage = new finalBookingDetails_page_1.FinalBookingDetails(loginPage.page);
        await use(finalBookingPage);
    }
});
var test_2 = require("@playwright/test");
Object.defineProperty(exports, "expect", { enumerable: true, get: function () { return test_2.expect; } });
//# sourceMappingURL=ui-fixture.js.map