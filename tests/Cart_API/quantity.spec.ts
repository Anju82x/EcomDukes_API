import { test, expect } from '@playwright/test';

test('Update Cart API', async ({ request }) => {

  // LOGIN API
  const loginResponse = await request.post(
    'https://api.ecom-facade.ecomdukes.in/auth/login',
    {
      data: {
        username: 'karthickrajaone@gmail.com',
        password: 'Qwerty@02',
        client_id: 'email_password_client',
        client_secret: '6df2ad849a05d30804bac2d965646aba1538473536174101b5fd0c65b07c93447fc1b5f0ba0b7dba'
      }
    }
  );

  // LOGIN VALIDATION
  expect(loginResponse.status()).toBe(200);

  console.log("Login Status:", loginResponse.status());

  // LOGIN RESPONSE
  const loginBody = await loginResponse.json();

  console.log("Login Body:", loginBody);

  // TOKEN FETCH
  const token = loginBody.code;

  console.log("Generated Token:", token);

  // UPDATE CART API
  const updateResponse = await request.patch(
    'https://api.ecom-facade.ecomdukes.in/carts/items',
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: '*/*',
        'Content-Type': 'application/json',
        origin: 'https://ecomdukes.in',
        referer: 'https://ecomdukes.in/',
        'x-origin': 'ecomdukes-customer'
      },

      data: {
        quantity: 2,
        productVariantId: '415de9f4-11ef-4282-9067-7c9a7199f165'
      }
    }
  );

  // PATCH STATUS
  console.log("PATCH Status:", updateResponse);

  // PATCH RESPONSE
  const responseBody = await updateResponse.text();

  console.log("PATCH Response:", responseBody);

  // PATCH VALIDATION
  expect(updateResponse.status()).toBe(204);

});