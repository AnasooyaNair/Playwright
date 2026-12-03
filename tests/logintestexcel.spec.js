import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginpage";
import { getData } from "../utils/excelreader";

const credential = getData();

test("login page test", async ({ page }) => {
  for (const data of credential) {
    const loginPage = new LoginPage(page);
    await loginPage.openApplication();
    await loginPage.login(data.username, data.password);
    if (data.expectedResult == "success") {
      await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    } else {
      await expect(page).toHaveURL("https://www.saucedemo.com/");
      await expect(loginPage.errorMsg).toBeVisible();
      await expect(loginPage.errorMsg).toContainText(data.expectedMessage);
    }
    await page.waitForTimeout(3000);
  }
});
