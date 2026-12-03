import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginpage";
import dataSet from "../utils/testData2.json";

for(const data of dataSet){
  test(`login page test- valid ${data.username} ${data.password}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    //const username1 = dataSet.username;
    //const password1 = dataSet.password;
    await loginPage.openApplication();
    await loginPage.login(data.username,data.password);
    //await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.waitForTimeout(3000);
  });
}