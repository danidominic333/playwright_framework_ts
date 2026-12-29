"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharedComponents = void 0;
const test_1 = require("@playwright/test");
class SharedComponents {
    page;
    myBookingsTab;
    eventsTab;
    homeTab;
    constructor(page) {
        this.page = page;
        this.myBookingsTab = this.page.getByTestId('nav-bookings');
        this.eventsTab = this.page.getByTestId('nav-events');
        this.homeTab = this.page.getByTestId('nav-home');
    }
}
exports.SharedComponents = SharedComponents;
//# sourceMappingURL=sharedComponents.page.js.map