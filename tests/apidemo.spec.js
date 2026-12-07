const { test, expect } = require("@playwright/test");

test("@api Get request - Fetch Users", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users",
  );
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  console.log(body[0].name);
  expect(body[0].name).toBe("Leanne Graham");
});

test("@api Post request - Create User", async ({ request }) => {
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/users",
    {
      data: {
        "name": "Anasooya",
        "username": "Anasooya123",
        "email": "Anasooya@gmail.com",
      },
    },
  );

  expect(response.status()).toBe(201);
  const responseBody = await response.json();
  console.log(responseBody.name);
  expect(responseBody.name).toBe("Anasooya");
  expect(responseBody.username).toBe("Anasooya123");
});
