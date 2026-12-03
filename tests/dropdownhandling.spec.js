/* There are two types of dropdowns:
1. Standard dropdowns 2. Custom dropdowns
if tagname is select then its a standard dropdown otherwise it is a custom dropdown.

In playwright, a native html dropdown(std dropdown) can be handled using selectOption() method.
We can select an option by value, label, index.

For custom dropdowns, we normally click the dropdown and then click the required option.

*/

import { test, expect } from "@playwright/test";

test('dropdown handling index', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const dropdownPy = page.locator('#dropdowm-menu-1')
  await dropdownPy.selectOption({ index: 2 });
  await page.waitForTimeout(5000);
});

test('dropdown handling value', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const dropdownTestNg = page.locator('#dropdowm-menu-2')
  await dropdownTestNg.selectOption({value :"testng"});
  await page.waitForTimeout(5000);
});

test('dropdown handling label', async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html");
  const dropdownJS = page.locator('#dropdowm-menu-3')
  await dropdownJS.selectOption({label :"JavaScript"});
  await page.waitForTimeout(5000);
});

console.log("*************homework dropdown**********************")

test('select handling index', async ({ page }) => {
  await page.goto("https://selenium.qabible.in/select-input.php");
  const selectClrY = page.locator('#single-input-field')
  await selectClrY.selectOption({index : 2});
  await page.waitForTimeout(5000);
});

test('select handling value', async ({ page }) => {
  await page.goto("https://selenium.qabible.in/select-input.php");
  const selectClrG = page.locator('#single-input-field')
  await selectClrG.selectOption({value : "Green"});
  await page.waitForTimeout(5000);
});

test('select handling label', async ({ page }) => {
  await page.goto("https://selenium.qabible.in/select-input.php");
  const selectClrR = page.locator('#single-input-field')
  await selectClrR.selectOption({label : "Red"});
  await page.waitForTimeout(5000);
});