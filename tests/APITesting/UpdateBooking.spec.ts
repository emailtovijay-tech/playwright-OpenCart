import { test, expect } from '@playwright/test';
import Ajv from 'ajv';

test('Update an existing booking using PUT', async ({ request }) => {
    const createBody = {
        firstname: 'Jim',
        lastname: 'Brown',
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: '2018-01-01',
            checkout: '2019-01-01'
        },
        additionalneeds: 'Breakfast'
    };

    const createResponse = await request.post('/booking/', { data: createBody });
    expect(createResponse.ok()).toBeTruthy();
    expect(createResponse.status()).toBe(200);

    const createResponseBody = await createResponse.json();
    expect(createResponseBody).toHaveProperty('bookingid');

    const bookingId = createResponseBody.bookingid;

    const authResponse = await request.post('/auth', {
        data: {
            username: 'admin',
            password: 'password123'
        }
    });

    expect(authResponse.ok()).toBeTruthy();
    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();
    expect(authBody).toHaveProperty('token');

    const token = authBody.token;

    const updateBody = {
        firstname: 'James',
        lastname: 'Brown',
        totalprice: 222,
        depositpaid: false,
        bookingdates: {
            checkin: '2024-09-01',
            checkout: '2024-09-10'
        },
        additionalneeds: 'Lunch'
    };

    const updateResponse = await request.put(`/booking/${bookingId}`, {
        data: updateBody,
        headers: {
            'Content-Type': 'application/json',
            Cookie: `token=${token}`
        }
    });

    expect(updateResponse.ok()).toBeTruthy();
    expect(updateResponse.status()).toBe(200);

    const updateResponseBody = await updateResponse.json();
    expect(updateResponseBody.firstname).toBe(updateBody.firstname);
    expect(updateResponseBody.lastname).toBe(updateBody.lastname);
    expect(updateResponseBody.totalprice).toBe(updateBody.totalprice);
    expect(updateResponseBody.depositpaid).toBe(updateBody.depositpaid);
    expect(updateResponseBody.additionalneeds).toBe(updateBody.additionalneeds);
    expect(updateResponseBody.bookingdates.checkin).toBe(updateBody.bookingdates.checkin);
    expect(updateResponseBody.bookingdates.checkout).toBe(updateBody.bookingdates.checkout);

    const schema = {
        type: 'object',
        properties: {
            firstname: { type: 'string' },
            lastname: { type: 'string' },
            totalprice: { type: 'number' },
            depositpaid: { type: 'boolean' },
            bookingdates: {
                type: 'object',
                properties: {
                    checkin: { type: 'string' },
                    checkout: { type: 'string' }
                },
                required: ['checkin', 'checkout'],
                additionalProperties: false
            },
            additionalneeds: { type: 'string' }
        },
        required: ['firstname', 'lastname', 'totalprice', 'depositpaid', 'bookingdates', 'additionalneeds'],
        additionalProperties: false
    };

    const ajv = new Ajv();
    const validate = ajv.compile(schema);
    const isValid = validate(updateResponseBody);

    expect(isValid).toBeTruthy();
});
