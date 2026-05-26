import { test, expect } from '@playwright/test';

test('MostView API Test', async ({ request }) => {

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

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  console.log("LOGIN BODY:", loginBody);


  const token = loginBody.access_token;

  console.log("TOKEN:", token);

//MOSTVIEW

  const mostview = await request.get(
    'https://api.ecom-facade.ecomdukes.in/products/most-viewed?filter=%7B%22fields%22%3A%7B%22name%22%3Atrue%2C%22id%22%3Atrue%2C%22featuredAssetId%22%3Atrue%2C%22productId%22%3Atrue%7D%2C%22include%22%3A%5B%7B%22relation%22%3A%22featuredAsset%22%2C%22scope%22%3A%7B%22fields%22%3A%7B%22preview%22%3Atrue%2C%22id%22%3Atrue%7D%7D%7D%2C%7B%22relation%22%3A%22product%22%2C%22scope%22%3A%7B%22fields%22%3A%7B%22deleted%22%3Afalse%2C%22deletedOn%22%3Afalse%2C%22deletedBy%22%3Afalse%2C%22createdBy%22%3Afalse%2C%22createdOn%22%3Afalse%2C%22modifiedOn%22%3Afalse%2C%22modifiedBy%22%3Afalse%7D%7D%7D%2C%7B%22relation%22%3A%22productVariantPrice%22%2C%22scope%22%3A%7B%22fields%22%3A%7B%22price%22%3Atrue%2C%22mrp%22%3Atrue%2C%22currencyCode%22%3Atrue%7D%7D%7D%2C%7B%22relation%22%3A%22productCustomizationFields%22%2C%22scope%22%3A%7B%22fields%22%3A%7B%22deleted%22%3Afalse%2C%22deletedOn%22%3Afalse%2C%22deletedBy%22%3Afalse%2C%22createdBy%22%3Afalse%2C%22createdOn%22%3Afalse%2C%22modifiedOn%22%3Afalse%2C%22modifiedBy%22%3Afalse%7D%7D%7D%2C%7B%22relation%22%3A%22wishlist%22%2C%22scope%22%3A%7B%22where%22%3A%7B%22deleted%22%3Afalse%2C%22customerId%22%3A%2295c601af-e2dc-b574-b7ee-52f5827d0142%22%7D%2C%22fields%22%3A%7B%22id%22%3Atrue%7D%7D%7D%2C%7B%22relation%22%3A%22reviews%22%2C%22scope%22%3A%7B%22fields%22%3A%7B%22rating%22%3Atrue%7D%2C%22where%22%3A%7B%22status%22%3A%22approved%22%7D%7D%7D%5D%7D',
    {
      headers: {
        Authorization: `Bearer ${'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ijk2Yzc4NzM0LWUzYWYtNjFkZi05YTc5LWI0ZDVlNDczZmI5MyIsImZpcnN0TmFtZSI6IkFuanUiLCJsYXN0TmFtZSI6IkNBIiwibWlkZGxlTmFtZSI6bnVsbCwidXNlcm5hbWUiOiJrYXJ0aGlja3JhamFvbmVAZ21haWwuY29tIiwiZW1haWwiOiJrYXJ0aGlja3JhamFvbmVAZ21haWwuY29tIiwicGhvbmUiOiI5MTg4OTE0ODYyMTAiLCJsYXN0TG9naW4iOm51bGwsInBob3RvVXJsIjpudWxsLCJkZXNpZ25hdGlvbiI6bnVsbCwiZG9iIjpudWxsLCJnZW5kZXIiOm51bGwsImRlZmF1bHRUZW5hbnRJZCI6IjYxYTM2MWRhLTZhMTEtNGVlYS0yNjU5LWM0MjlkMDg3NzFlMiIsInBlcm1pc3Npb25zIjpbIlZpZXdTZWxsZXIiLCJDcmVhdGVDdXN0b21lciIsIlZpZXdDdXN0b21lciIsIlVwZGF0ZUN1c3RvbWVyIiwiRGVsZXRlQ3VzdG9tZXIiLCJDcmVhdGVPcmRlciIsIlZpZXdPcmRlciIsIlVwZGF0ZU9yZGVyIiwiRGVsZXRlT3JkZXIiLCJDcmVhdGVDYXJ0IiwiVmlld0NhcnQiLCJVcGRhdGVDYXJ0IiwiRGVsZXRlQ2FydCIsIkNyZWF0ZVBheW1lbnQiLCJWaWV3UGF5bWVudCIsIlVwZGF0ZVBheW1lbnQiLCJEZWxldGVQYXltZW50IiwiVmlld1Byb2R1Y3QiLCJWaWV3Q2F0ZWdvcnkiLCJWaWV3RmFjZXQiLCJWaWV3RmFxIiwiVmlld0NvbmZpZ3VyYXRpb24iLCJWaWV3UGxhbiIsIlZpZXdGZWF0dXJlIiwiVmlld0ZlYXR1cmVWYWx1ZSIsIlZpZXdQbGFuRmVhdHVyZVZhbHVlIiwiVmlld0NvbGxlY3Rpb24iLCJWaWV3QXNzZXQiLCJWaWV3V2FyZWhvdXNlIiwiVmlld1Rlcm1zQW5kQ29uZGl0aW9uIiwiVmlld1ByaXZhY3lQb2xpY3kiLCJWaWV3VGF4Q2F0ZWdvcnkiLCJWaWV3Q2FtcGFpZ24iLCJWaWV3UHJvbW9Db2RlIiwiQ3JlYXRlQWRkcmVzcyIsIlVwZGF0ZUFkZHJlc3MiLCJEZWxldGVBZGRyZXNzIiwiVmlld0FkZHJlc3MiLCJDcmVhdGVXaXNobGlzdCIsIlVwZGF0ZVdpc2hsaXN0IiwiRGVsZXRlV2lzaGxpc3QiLCJWaWV3V2lzaGxpc3QiLCJDcmVhdGVSZXZpZXciLCJVcGRhdGVSZXZpZXciLCJEZWxldGVSZXZpZXciLCJWaWV3UmV2aWV3IiwiVmlld1BhZ2VTZWN0aW9uIiwiQ3JlYXRlUmVmZXJyYWwiLCJVcGRhdGVSZWZlcnJhbCIsIkRlbGV0ZVJlZmVycmFsIiwiVmlld1JlZmVycmFsIiwiQ3JlYXRlUmVmZXJyYWxQcm9ncmFtIiwiVXBkYXRlUmVmZXJyYWxQcm9ncmFtIiwiRGVsZXRlUmVmZXJyYWxQcm9ncmFtIiwiVmlld1JlZmVycmFsUHJvZ3JhbSIsIkNyZWF0ZUR1a2VDb2luIiwiVXBkYXRlRHVrZUNvaW4iLCJEZWxldGVEdWtlQ29pbiIsIlZpZXdEdWtlQ29pbiIsIkNyZWF0ZUNoYXQiLCJWaWV3Q2hhdCIsIlVwZGF0ZUNoYXQiLCJEZWxldGVDaGF0IiwiQ3JlYXRlQ2hhdE1lc3NhZ2UiLCJWaWV3Q2hhdE1lc3NhZ2UiLCJVcGRhdGVDaGF0TWVzc2FnZSIsIkRlbGV0ZUNoYXRNZXNzYWdlIiwiVmlld0xlZ2FsIiwiQ3JlYXRlU3VwcG9ydCIsIlZpZXdTdXBwb3J0IiwiVXBkYXRlU3VwcG9ydCIsIkRlbGV0ZVN1cHBvcnQiLCJDcmVhdGVTZXJ2aWNlUmVxdWVzdCIsIlZpZXdTZXJ2aWNlUmVxdWVzdCIsIlVwZGF0ZVNlcnZpY2VSZXF1ZXN0IiwiRGVsZXRlU2VydmljZVJlcXVlc3QiLCJWaWV3RWNvbWR1a2VTZXJ2aWNlIiwiVmlld0Rpc2NvdW50IiwiVmlld05vdGlmaWNhdGlvbiIsIlZpZXdTdWJzY3JpcHRpb24iLCJWaWV3SW52ZW50b3J5IiwiVmlld1NoaXBwaW5nUnVsZSJdLCJyb2xlIjoiQ3VzdG9tZXIiLCJ1c2VyUHJlZmVyZW5jZXMiOnsibG9jYWxlIjoiZW4ifSwidGVuYW50SWQiOiI2MWEzNjFkYS02YTExLTRlZWEtMjY1OS1jNDI5ZDA4NzcxZTIiLCJ1c2VyVGVuYW50SWQiOiJmOGI0MDlhYi0yMmEyLTU1MDEtYjgxOS0xOTk0MmMzMDI2ZGUiLCJzdGF0dXMiOjEsImRlZmF1bHRUZW5hbnQiOnsiZGVsZXRlZCI6ZmFsc2UsImRlbGV0ZWRPbiI6bnVsbCwiZGVsZXRlZEJ5IjpudWxsLCJjcmVhdGVkT24iOiIyMDI1LTA4LTI1VDA3OjI2OjE1LjAzMVoiLCJtb2RpZmllZE9uIjoiMjAyNS0wOC0yNVQwNzoyNjoxNS4wMzFaIiwiY3JlYXRlZEJ5IjpudWxsLCJtb2RpZmllZEJ5IjpudWxsLCJpZCI6IjYxYTM2MWRhLTZhMTEtNGVlYS0yNjU5LWM0MjlkMDg3NzFlMiIsIm5hbWUiOiJlY29tZHVrZXMiLCJrZXkiOiJlY29tZHVrZXMiLCJhZGRyZXNzIjpudWxsLCJ3ZWJzaXRlIjpudWxsLCJjaXR5IjpudWxsLCJzdGF0ZSI6bnVsbCwiemlwIjpudWxsLCJjb3VudHJ5IjpudWxsLCJzdGF0dXMiOjF9LCJpYXQiOjE3NzkzNTQ4OTksImV4cCI6MTc3OTM1ODQ5OSwiaXNzIjoiZWNvbWR1a2VzIn0.qT3ZgdQjmXP43YjGjnYxm9dLhhEvuRj0PtejQ1fUTCs'}`
      }
    }
  );

  console.log("STATUS:", mostview.status());

  const text2 = await mostview.text();

  console.log("RAW RESPONSE:", text2);

  expect(mostview.status()).toBe(200);

});