"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiLogin = apiLogin;
const test_1 = require("@playwright/test");
async function apiLogin() {
    const apiContext = await test_1.request.newContext();
    const response = await apiContext.post(`${process.env.API_BASE_URL}/login`, {
        data: {
            username: process.env.API_USERNAME,
            password: process.env.API_PASSWORD,
        },
    });
    if (!response.ok()) {
        throw new Error(`API login failed with status ${response.status()}`);
    }
    const loginResponseBody = await response.json();
    const token = loginResponseBody.token;
    return token;
}
//# sourceMappingURL=api-login.js.map