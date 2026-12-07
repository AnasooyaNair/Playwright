import { test, expect } from "@playwright/test";

test("@web client app login", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("standarduser");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
  await expect(page.locator(".error-message-container.error")).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
  await page.locator("#user-name").fill("");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#login-button").click();
  console.log(await page.locator(".inventory_item_name").first().textContent());
  console.log(await page.locator(".inventory_item_name").last().textContent());
  console.log(await page.locator(".inventory_item_name").nth(0).textContent());
  console.log(await page.locator(".inventory_item_name").nth(1).textContent());
  console.log(await page.locator(".inventory_item_name").nth(2).textContent());
  console.log(await page.locator(".inventory_item_name").nth(3).textContent());
  console.log(await page.locator(".inventory_item_name").nth(4).textContent());
  console.log(await page.locator(".inventory_item_name").nth(5).textContent());
  const productName = "Sauce Labs Backpack";
  const product = page.locator(".inventory_item_name");
  const count = await product.count();
  console.log(count);
  for (let i = 0; i < count; i++) {
    if ((await product.nth(i).textContent()) === productName) {
      await page
        .locator(".inventory_item")
        .nth(i)
        .locator("//button[text()='Add to cart']")
        .click();
      break;
    }
  }

  await page.locator("#shopping_cart_container").click();
  expect(await page.locator(".inventory_item_name ").isVisible()).toBeTruthy();
  await page.locator("#checkout").click();
  await page.locator("#first-name").fill("Anasooya");
  await page.locator("#last-name").fill("Nair");
  await page.locator("#postal-code").fill("682030");
  await page.locator("#continue").click();
  expect(await page.locator(".inventory_item_name").isVisible()).toBeTruthy();
  await expect(page.locator(".inventory_item_price")).toHaveText("$29.99");
  console.log(await page.locator(".summary_total_label").textContent());
  await expect(page.locator(".summary_total_label")).toHaveText(
    "Total: $32.39",
  );
  await page.locator("#finish").click();
  await expect(page.locator(".complete-header")).toHaveText(
    "Thank you for your order!",
  );

  await expect(page.locator(".complete-text")).toBeVisible();

  console.log("Order placed successfully");
});
