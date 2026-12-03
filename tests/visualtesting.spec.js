/*Visual testing in playwright verifies the visual appearance of a web page by comparing the current screenshot with a previously
saved baseline screenshot.
For a static page, capture the baseline using toHaveScreenshot(), then run the test again to detect unexpected
changes in layout, colours, fonts or other UI elements.

How does visual testing works?
step1: Capture the baseline screenshot. - takes first screenshot of the page - this becomes the expected appearance.
step2. Run the test again.- Playwright captures a new screenshot of the same page.
step3. Compares screenshots.- Playwright compares the new screenshot with the baseline and reports visual difference.

What can visual testing detect?
1. Login button moved to a different position.
2. Background color changed.
3. Font size or text alignment changed.
4. Logo disappeared.
5. Input field becomes wider or narrow.
*/



import { test, expect } from "@playwright/test";
import { createPublicKey } from "node:crypto";

test("visual testing", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.waitForLoadState("networkidle");
  await expect(page).toHaveScreenshot("loginpage.png", { threshold: 0 });
  // how much visual diff(per pixel) is allowed
  // if threshold is 0 then strict (no diff allowed)
  // 0.1 very small difference allowed.
  // 0.2 small difference allowed.
  //1 large diff allowed.
  await page.waitForTimeout(3000);
});



test('Visual Testing new ', async ({page}) => {
  await page.goto("https://www.saucedemo.com");
  expect(await page.screenshot()).toMatchSnapshot("saucedemo.png");
  
})


