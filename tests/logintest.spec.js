import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginpage";

  test("login page test- valid", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = "standard_user";
    const password = "secret_sauce";
    await loginPage.openApplication();
    await loginPage.login(username,password);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.waitForTimeout(3000);
  });

    test("login page test- invalid password", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = "standard_user";
    const password = "secet123";
    await loginPage.openApplication();
    await loginPage.login(username,password);
    await expect(loginPage.errorMsg).toBeVisible();
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    await page.waitForTimeout(3000);
  });

    test("login page test- invalid username", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = "stand";
    const password = "secret_sauce";
    await loginPage.openApplication();
    await loginPage.login(username,password);
    await expect(loginPage.errorMsg).toBeVisible();
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    await page.waitForTimeout(3000);
  });

    test("login page test- invalid username and invalid password", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = "stand";
    const password = "secret123";
    await loginPage.openApplication();
    await loginPage.login(username,password);
    await expect(loginPage.errorMsg).toBeVisible();
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    await page.waitForTimeout(3000);
  });