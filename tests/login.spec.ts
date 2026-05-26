import { test, expect } from '@playwright/test';

test('Login API Automation', async ({ request }) => {

  const response = await request.post(
    'https://api.ecom-facade.ecomdukes.in/auth/login',
    {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },

      data: {
        username: 'karthickrajaone@gmail.com',
        password: 'Qwerty@02',
        client_id: 'email_password_client',
        client_secret: '6df2ad849a05d30804bac2d965646aba1538473536174101b5fd0c65b07c93447fc1b5f0ba0b7dba'
      }
    }
  );

  console.log("STATUS:", response.status());

  // Print raw response first
  const text = await response.text();

  console.log("RAW RESPONSE:", text);

  // Convert to JSON safely
  const body = JSON.parse(text);

  console.log("BODY:", body);

  expect(response.status()).toBe(200);

  expect(body).toHaveProperty('code');
});