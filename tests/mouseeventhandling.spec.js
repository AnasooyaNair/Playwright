/** */
import { test, expect } from "@playwright/test";

test("Mouse event handling - right click", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/drag-drop.php");
  await page.locator('//span[text()="Draggable n°1"]').click({button : 'right'});
  
  await page.waitForTimeout(8000);
});

test("Mouse event handling - mouse hover", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/drag-drop.php");
  await page.locator('#others').hover();
  await page.waitForTimeout(8000);
});

test("Mouse event handling - double click", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/drag-drop.php");
  await page.getByText('Draggable Items List').dblclick();
  await page.waitForTimeout(8000);
});

test("Mouse event handling - drag and drop", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/drag-drop.php");
  await page.getByText('Draggable n°1').dragTo(page.locator("#mydropzone"));
  await page.waitForTimeout(8000);
});