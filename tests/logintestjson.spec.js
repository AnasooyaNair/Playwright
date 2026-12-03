import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginpage";
import validLoginData from "../utils/testData.json";

  test("login page test- valid", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username1 = validLoginData.username;
    const password1 = validLoginData.password;
    await loginPage.openApplication();
    await loginPage.login(username1,password1);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.waitForTimeout(3000);
  });