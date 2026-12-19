import { test, expect } from '@playwright/test';

test('Проверка доступности API (Healthcheck/ping)', async ({ request }) => {
    const response = await request.get('/ping');
    expect(response.status()).toBe(201);
});