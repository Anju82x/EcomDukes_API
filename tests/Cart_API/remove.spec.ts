import { test, expect } from '@playwright/test';

test('Remove From Cart API Test', async ({ request }) => {

  // LOGIN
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

  console.log("Login Status:", loginResponse.status());
  const loginBody = await loginResponse.json();

  console.log("Login Body:", loginBody);

  const token = loginBody.access_token;

  console.log("Generated Token:", token);
  // DELETE CART API
  const deleteResponse = await request.get(
    'https://api.ecom-facade.ecomdukes.in/carts/active?filter=%7B%22include%22%3A%5B%7B%22relation%22%3A%22cartItems%22%2C%22scope%22%3A%7B%22where%22%3A%7B%22deleted%22%3Afalse%7D%7D%7D%5D%7D',
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
    }
  );

  
  console.log("delete Status:", deleteResponse.status());

  console.log(await deleteResponse.text());


  expect(deleteResponse.status()).toBe(200);
});