import { test as baseTest, expect, request } from '@playwright/test';
import { ApiClient } from '../api/api-client';
import { setUpURL } from '../api/api-setup';
import apiBookingData from '../../utils/apiBookingTestData.json';

type BookingResponse = {
    token: string;
    bookingId: string;
    bookingReference: string;
}

type myAPIFixture = {
    apiClient: ApiClient;
    apiBooking: BookingResponse;
}

export const apiTest = baseTest.extend<myAPIFixture>({
    apiClient: async ({ }, use) => {
        const apiClient: ApiClient = await setUpURL();
        await apiClient.init();
        await use(apiClient);
        await apiClient.dispose();
    },
    apiBooking: async ({ apiClient }, use) => {
        const response = await apiClient.post('bookings', apiBookingData);
        if (!response.ok()) {
            throw new Error(`Booking request failed with status ${response.status()}: ${response.statusText()}`);
        }
        const bookingDetails = await response.json();

        const authHeader = apiClient.defaultHeaders['Authorization'];
        const extractedtoken = authHeader?.replace(/^Bearer\s+/i, '');
        const bookingres: BookingResponse = {
            token: extractedtoken,
            bookingId: bookingDetails.data.id,
            bookingReference: bookingDetails.data.bookingRef,
        }

        await use(bookingres);
        const cancelResponse = await apiClient.delete(`bookings/${bookingres.bookingId}`);
        if (!cancelResponse.ok()) {
            throw new Error(`Booking deletion failed with status ${response.status()}: ${response.statusText()}`);
        }
    }
});
export { expect } from '@playwright/test';  