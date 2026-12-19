import { expect } from '@playwright/test';

export function validateBookingResponseSchema(body) {
    expect(body).toHaveProperty('bookingid');
    expect(typeof body.bookingid).toBe('number');

    expect(body).toHaveProperty('booking');
    expect(typeof body.booking).toBe('object');
    expect(body.booking).not.toBeNull();

    const { booking } = body;
    expect(typeof booking.firstname).toBe('string');
    expect(typeof booking.lastname).toBe('string');
    expect(typeof booking.totalprice).toBe('number');
    expect(typeof booking.depositpaid).toBe('boolean');

    expect(booking).toHaveProperty('bookingdates');
    expect(typeof booking.bookingdates.checkin).toBe('string');
    expect(typeof booking.bookingdates.checkout).toBe('string');
    expect(booking.bookingdates.checkin).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(booking.bookingdates.checkout).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    if (booking.additionalneeds !== undefined) {
        expect(typeof booking.additionalneeds).toBe('string');
    }
}