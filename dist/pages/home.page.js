"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomePage = void 0;
const test_1 = require("@playwright/test");
class HomePage {
    page;
    welcomeMessage;
    browseEventsButton;
    constructor(page) {
        this.page = page;
        this.welcomeMessage = this.page.locator('text=Welcome');
        this.browseEventsButton = this.page.getByRole('link', { name: 'Browse Events', exact: true });
    }
}
exports.HomePage = HomePage;
//# sourceMappingURL=home.page.js.map