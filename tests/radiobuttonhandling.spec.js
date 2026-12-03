/* we can only check radio button cannot uncheck radio button */
import { test, expect } from "@playwright/test";

test('radio button handling - check', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const radioBtnBlue = page.locator('//input[@value="blue"]')
  await radioBtnBlue.check();
  const status = await radioBtnBlue.isChecked();
  console.log(status);
  await page.waitForTimeout(5000);
});

test('radio button handling - click', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const radioBtnGreen = page.locator('//input[@value="green"]')
  await radioBtnGreen.click();
  const status = await radioBtnGreen.isChecked();
  console.log(status);
  await expect(radioBtnGreen).toBeChecked();
  await page.waitForTimeout(5000);
});

test('radio button status', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const radioBtnBlue = page.locator('//input[@value="blue"]')
  if(await radioBtnBlue.isChecked()){
    console.log("radio btn already selected");
  }else{
  await radioBtnBlue.check();
  console.log('radio btn was not selected. Now selected');
  }
  const status = await radioBtnBlue.isChecked();
  console.log(status);
  await page.waitForTimeout(5000);
});

