import { ApiClient, ApiClientOptions } from "./api-client"
import { request } from '@playwright/test';



export const setUpURL = async (): Promise<ApiClient> => {
    const apiContext = await request.newContext();
    const response = await apiContext.post(`${process.env.API_LOGIN_URL}`, {
        data: {
            email: `${process.env.USERNAME}`,
            password: `${process.env.PASSWORD}`
        },
        headers: {
            'Content-Type': 'application/json',
        }
    });
    const responseJSON = await response.json();
    const token = responseJSON.token;

    const apiConfig: ApiClientOptions = {
        baseURL: process.env.API_BASEPATH || '',
        extraHTTPHeaders: {
            Authorization: `Bearer ${token}`,
        }
    }
    const apiClient = new ApiClient(apiConfig);
    return apiClient;
}