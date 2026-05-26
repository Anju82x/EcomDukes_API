import { test, expect } from '@playwright/test';

test('Collections API Test', async ({ request }) => {

  const loginResponse = await request.post(
    'https://api.ecom-facade.ecomdukes.in/auth/login',
    {
      data: {
        username: 'karthickrajaone@gmail.com',
        password: 'Qwerty@02',
        client_id: 'email_password_client',
        client_secret: '6d7f1d52-2d4b-4b2f-a8e2-d3df2fcb4f50'
      }
    }
  );

  console.log("Login Status:", loginResponse.status());

  const loginBody = await loginResponse.json();

  console.log("Login Body:", loginBody);

  const token = loginBody.access_token;

  console.log("TOKEN:", token);

  const collection = await request.get(
    'https://api.ecom-facade.ecomdukes.in/collections',
    {
      headers: {
        Authorization: token,
        Accept: 'application/json'
      }
    }
  );

  console.log("Collection Status:", collection.status());

  console.log(await collection.text());

  expect(collection.status()).toBe(200);

});
  