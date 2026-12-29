"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setUpURL = void 0;
const api_client_1 = require("./api-client");
const test_1 = require("@playwright/test");
const setUpURL = async () => {
    const apiContext = await test_1.request.newContext();
    const access_token = await apiContext.post(`${process.env.LOGIN_URL}`, {
        data: {
            email: `${process.env.USERNAME}`,
            password: `${process.env.PASSWORD}`
        },
        headers: {
            'Content-Type': 'application/json',
        }
    });
    const apiConfig = {
        baseURL: process.env.API_BASEPATH || '',
        extraHTTPHeaders: {
            Authorization: `${access_token}`,
        }
    };
    const apiClient = new api_client_1.ApiClient(apiConfig);
    return apiClient;
};
exports.setUpURL = setUpURL;
//# sourceMappingURL=api-setup.js.map