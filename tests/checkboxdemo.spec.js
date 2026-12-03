import { test, expect } from "@playwright/test";

test('Single check box', async ({ page }) => {
  await page.goto("https://selenium.qabible.in/check-box-demo.php");
  const checkBox = page.locator('//input[@id="gridCheck"]')
  await checkBox.check();
  const successMsg = page.locator('//div[contains(text(),"Success - Check box is checked")]');
  await successMsg.textContent();
  console.log(successMsg);
  await page.waitForTimeout(5000);
});

test('Multiple checkbox', async ({ page }) => {
  await page.goto("https://selenium.qabible.in/check-box-demo.php");
  const checkBox1 = page.locator('//input[@id="check-box-one"]')
  await checkBox1.check();
  const checkBox2 = page.locator('input[id="check-box-two"]')
  await checkBox2.check();
  const checkBox3 = page.locator('input[id="check-box-three"]')
  await checkBox3.check();
  const selectAllBtn = page.locator('//input[@value= "Select All"]');
  await selectAllBtn.click();
  const unselectAllBtn = page.locator('//input[@value= "Unselect All"]');
  await unselectAllBtn.click();
  await page.waitForTimeout(5000);
});