import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../api/BookingApiClient.js';
import { newBookingData } from '../test-data/bookingData.js';
import { validateBookingResponseSchema } from '../schemas/booking.schema.js';

test.describe('Контрактное тестирование API', () => {
    test('Ответ POST /booking соответствует схеме', async ({ request }) => {
        const api = new BookingApiClient(request);
        const response = await api.createBooking(newBookingData);
        let body = null;

        try {
            expect(response.status()).toBe(200);
            body = await response.json();
            validateBookingResponseSchema(body);
        } finally {
            if(body?.bookingid) {
            const authRes = await api.createToken();
            const { token } = await authRes.json();
            await api.deleteBooking(body.bookingid, token);
            }
        }
    });
});