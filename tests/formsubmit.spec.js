import { test, expect } from "@playwright/test";

test('form submit test', async ({ page }) => {
  await page.goto("https://selenium.qabible.in/form-submit.php");
  const firstName = page.locator("#validationCustom01");
  await firstName.fill("Anasooya");
  const lastName = page.locator("#validationCustom02");
  await lastName.fill("M");
  const userName = page.locator("#validationCustomUsername");
  await userName.fill("Anasooya");
  const city = page.locator('input[placeholder="City"]');
  await city.fill("Kochi");
  const state = page.locator('input[placeholder="State"]');
  await state.fill("Kerala");
  const zip = page.locator('input[placeholder="Zip"]');
  await zip.fill("1234");
  //const checkBox = page.getByRole('checkbox', { name:"Agree to terms and conditions"});
  //await checkBox.toBeChecked();
  const submitBtn = page.locator('//button[text()="Submit form"]');
  await submitBtn.click();
  await page.waitForTimeout(3000);
});