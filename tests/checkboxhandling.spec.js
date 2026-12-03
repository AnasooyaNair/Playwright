import { test, expect } from "@playwright/test";

test('checkbox handling - check', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const checkbox = page.locator('//input[@value="option-4"]')
  await checkbox.check();
  const status = await checkbox.isChecked();
  console.log(status);
  await page.waitForTimeout(5000);
});

test('checkbox handling - click', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const checkbox = page.locator('//input[@value="option-1"]')
  await checkbox.click();
  await page.waitForTimeout(5000);
});

test('checkbox handling - uncheck', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const checkbox = page.locator('//input[@value="option-3"]')
  await checkbox.uncheck();
  await page.waitForTimeout(5000);
});

test('checkbox status', async ({ page }) => {
  await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');
  const checkbox = page.locator('//input[@value="option-2"]')
  if (await checkbox.isChecked()) {
    console.log('Checkbox is already selected');
  } else {
    await checkbox.check();
    console.log('Checkbox was not selected. Now selected');
  }
});