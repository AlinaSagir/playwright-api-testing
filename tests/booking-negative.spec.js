import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../api/BookingApiClient';
import { newBookingData, updatedBookingData } from '../test-data/bookingData.js';

test.describe('Негативные сценарии API (403/404)', () => {
    test('Запрос несуществующего бронирования возвращает 404', async ({ request }) => {
        const api = new BookingApiClient(request);
        const response = await api.getBookingById(9999999);

        expect(response.status()).toBe(404);
    });

    test('Изменение и удаление брони без токена возвращает 403', async ({ request }) => {
        const api = new BookingApiClient(request);

        const createRes = await api.createBooking(newBookingData);
        expect(createRes.status()).toBe(200);
        const { bookingid } = await createRes.json();

        const authRes = await api.createToken();
        const { token } = await authRes.json();

        try {
        const putRes = await api.updateBooking(bookingid, updatedBookingData, 'invalid_token');
        expect(putRes.status()).toBe(403);

        const patchRes = await api.partialUpdateBooking(bookingid, { totalprice: 999 }, 'invalid_token');
        expect(patchRes.status()).toBe(403);

        const deleteRes = await api.deleteBooking(bookingid, 'invalid_token');
        
        expect(deleteRes.status()).toBe(403);
        } finally {
            await api.deleteBooking(bookingid, token);
        }
    });
});