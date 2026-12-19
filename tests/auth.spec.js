import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../api/BookingApiClient';

test.describe('Авторизация (POST /auth)', () => {
    test('Успешное получение токена с валидными данными', async ({ request }) => {
        const api = new BookingApiClient(request);
        const response = await api.createToken('admin', 'password123');

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body).toHaveProperty('token');
        expect(typeof body.token).toBe('string');
        expect(body.token).toBeTruthy();
    });

    test('Ошибка авторизации при неверном пароле', async ({ request }) => {
        const api = new BookingApiClient(request);
        const response = await api.createToken('admin', 'wrong_password');

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.reason).toBe('Bad credentials');
        expect(body).not.toHaveProperty('token');
    });
});