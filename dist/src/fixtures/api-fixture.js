"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiTest = void 0;
const test_1 = require("@playwright/test");
const api_client_1 = require("../api/api-client");
const api_setup_1 = require("../api/api-setup");
exports.apiTest = test_1.test.extend({
    apiClient: async ({}, use) => {
        const apiClient = await (0, api_setup_1.setUpURL)();
        await apiClient.init();
        await use(apiClient);
        await apiClient.dispose();
    }
});
//# sourceMappingURL=api-fixture.js.map