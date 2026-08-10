const { test, expect } = require('@playwright/test');
require('dotenv').config();
test('ReqRes API Assignment', async ({ request }) => {
    const apiKey = process.env.REQRES_API_KEY;
    const createResponse = await request.post(
        'https://reqres.in/api/users',
        {
            headers: {
                'x-api-key': apiKey
            },
            data: {
                name: 'Supriya',
                job: 'QA Engineer'
            }
        }
    );
    expect(createResponse.status()).toBe(201);
    const createdUser = await createResponse.json();
    console.log('Created User:', createdUser);
    const userId = createdUser.id;
    expect(userId).toBeTruthy();
    const getResponse = await request.get(
        'https://reqres.in/api/users/2',
        {
            headers: {
                'x-api-key': apiKey
            }
        }
    );
    expect(getResponse.status()).toBe(200);
    const userDetails = await getResponse.json();
    console.log('User Details:', userDetails);
    expect(userDetails.data).toBeTruthy();
    const updateResponse = await request.put(
        'https://reqres.in/api/users/2',
        {
            headers: {
                'x-api-key': apiKey
            },
            data: {
                name: 'Supriya Updated',
                job: 'Senior QA Engineer'
            }
        }
    );
    expect(updateResponse.status()).toBe(200);
    const updatedUser = await updateResponse.json();
    console.log('Updated User:', updatedUser);
    expect(updatedUser.name).toBe('Supriya Updated');
});