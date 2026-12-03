import { test, expect } from "@playwright/test";

test("login page test- valid", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  const userName = page.locator("#user-name");
  await userName.fill("standard_user");
  const password = page.locator("#password");
  await password.fill("secret_sauce");
  const loginBtn = page.locator("#login-button");
  await loginBtn.click();
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await page.waitForTimeout(3000);
});

test("login page test- invalid password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  const userName = page.locator("#user-name");
  await userName.fill("standard_user");
  const password = page.locator("#password");
  await password.fill("secret234");
  const loginBtn = page.locator("#login-button");
  await loginBtn.click();
  const errorMsg = page.locator('//h3[@data-test="error"]');
  await expect(errorMsg).toBeVisible();
  await page.waitForTimeout(3000);
});

test("login page test- invalid username", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  const userName = page.locator("#user-name");
  await userName.fill("erro12r_user");
  const password = page.locator("#password");
  await password.fill("secret_sauce");
  const loginBtn = page.locator("#login-button");
  await loginBtn.click();
  //const error = page.locator('//h3[@data-test="error"]');
  const errorMsg = page.locator('[data-test="error"]');
  await expect(errorMsg).toBeVisible();
  await expect(errorMsg).toContainText(
    "Username and password do not match any user in this service",
  );
  await page.waitForTimeout(3000);
});

test("login page test- invalid username and invalid password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  const userName = page.locator("#user-name");
  await userName.fill("problem_user");
  const password = page.locator("#password");
  await password.fill("secret234");
  const loginBtn = page.locator("#login-button");
  await loginBtn.click();
  const errorMsg = page.locator('[data-test="error"]');
  await expect(errorMsg).toBeVisible();
  await expect(errorMsg).toContainText(
    "Username and password do not match any user in this service",
  );
  await page.waitForTimeout(3000);
});
