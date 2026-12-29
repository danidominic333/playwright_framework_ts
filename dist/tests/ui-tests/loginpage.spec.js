"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ui_fixture_1 = require("../../src/fixtures/ui-fixture");
(0, ui_fixture_1.test)('Verify Login page loads as expected', async ({ loginPage }) => {
    await loginPage.goto();
    await (0, ui_fixture_1.expect)(loginPage.signInHeading).toBeVisible();
    await (0, ui_fixture_1.expect)(loginPage.usernameInput).toBeVisible();
});
(0, ui_fixture_1.test)('Verify password inout and the login page url is as expected', async ({ loginPage }) => {
    await loginPage.goto();
    await (0, ui_fixture_1.expect)(loginPage.passwordInput).toBeVisible();
    await (0, ui_fixture_1.expect)(loginPage.page).toHaveURL(/login/);
    await (0, ui_fixture_1.expect)(loginPage.loginButton).toBeVisible();
});
//# sourceMappingURL=loginpage.spec.js.map