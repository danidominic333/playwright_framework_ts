import { request } from '@playwright/test';


export async function apiLogin() {
    const apiContext = await request.newContext();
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