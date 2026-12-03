
import { test, expect } from "@playwright/test";

test("visual testing dynamic webpage", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/index.php");
  await page.waitForLoadState("networkidle");
  await page.locator('//div[@id="carouselExampleIndicators"]').evaluate((element)=> {
    element.style.display = "none"; //hiding element from the page
  }
)
  await expect(page).toHaveScreenshot("obsqurademosite.png", { threshold: 0.2});
  // how much visual diff(per pixel) is allowed
  // if threshold is 0 then strict (no diff allowed)
  // 0.1 very small difference allowed.
  // 0.2 small difference allowed.
  //1 large diff allowed.
  await page.waitForTimeout(3000);
});
