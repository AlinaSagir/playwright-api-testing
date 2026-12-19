import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../api/BookingApiClient';
import { newBookingData, updatedBookingData } from '../test-data/bookingData.js';

test.describe('Жизненный цикл бронирования (CRUD)', () => {
    let token;

    test.beforeAll(async ({ request }) => {
        const api = new BookingApiClient(request);
        const authResponse = await api.createToken();
        const authBody = await authResponse.json();
        token = authBody.token;
    });

    test('Создание, чтение, обновление и удаление бронирования', async ({ request }) => {
        const api = new BookingApiClient(request);

        const createRes = await api.createBooking(newBookingData);
        expect(createRes.status()).toBe(200);
        const createdBody = await createRes.json();
        const bookingId = createdBody.bookingid;
        expect(bookingId).toBeTruthy();
        expect(createdBody.booking).toEqual(newBookingData);

        const getRes = await api.getBookingById(bookingId);
        expect(getRes.status()).toBe(200);
        expect(await getRes.json()).toEqual(newBookingData);

        const putRes = await api.updateBooking(bookingId, updatedBookingData, token);
        expect(putRes.status()).toBe(200);
        expect(await putRes.json()).toEqual(updatedBookingData);

        const patchRes = await api.partialUpdateBooking(bookingId, { totalprice: 999}, token);
        expect(patchRes.status()).toBe(200);
        const patchedBody = await patchRes.json();
        expect(patchedBody.totalprice).toBe(999);
        expect(patchedBody.firstname).toBe(updatedBookingData.firstname);

        const deleteRes = await api.deleteBooking(bookingId, token);
        expect(deleteRes.status()).toBe(201);

        const checkDeletedRes = await api.getBookingById(bookingId);
        expect(checkDeletedRes.status()).toBe(404);
    });
});