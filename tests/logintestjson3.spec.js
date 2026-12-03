import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginpage";
import dataSet from "../utils/testData3.json";

for(const data of dataSet){
  test(`login page test- valid ${data.scenario}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.openApplication();
    await loginPage.login(data.username,data.password);
    if(data.expectedResult == "success") {
       await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    } else {
      await expect(page).toHaveURL("https://www.saucedemo.com/");
      await expect(loginPage.errorMsg).toBeVisible();
       await expect(loginPage.errorMsg).toContainText(
        data.expectedMessage
    );
    }
    await page.waitForTimeout(3000);
  });
}