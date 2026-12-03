/*

*/

import { test, expect } from "@playwright/test";

test("calendar validation", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/date-picker.php");
  await page.locator("#single-input-field").click();
  const targetYear = 1997;
  await expect(page.locator(".dropdown-menu")).toBeVisible(); //wait until the calendar pop up element is visible on the page,
  //and verify that it is displayed.
  //We do not immediately interact with the calendar because, UI may take time to load.
  const switchBtn = page.locator(".datepicker-switch:visible"); //Visible is used to filter and select only the visible element.
  await switchBtn.click();
  await switchBtn.click();
  let attempt = 5; //avoid infinite loop.
  while (attempt--) {
    const decades = await switchBtn.innerText(); // gets the text visible on the screen.
    //reads the current calendar headed text.[2020-2029].
    const startYear = parseInt(decades.split("-")[0].trim());
    //decades= "2020-2029"
    //decades.split('-')=["2020","2029"]
    //[0] = [" 2020 "]
    //trim() = ["2020"]
    //startyear = 2020 --->parseInt used to convert to int
    //1997>=2020 &&
    //2010-2019
    //1997>=2010
    //2000-2009
    //1997>=2000
    //1990-1999
    //1997>=1990 && 1997<=1990+9
    if (targetYear >= startYear && targetYear <= startYear + 9) {
      break;
    }
    await page.locator(".prev:visible").click();
  }
  await page.locator(".year:visible").filter({ hasText: "1997" }).click();
  await page.locator(".month:visible").filter({ hasText: "Jun" }).click();
  await page
    .locator(".day:not(.old):not(.new)")
    .filter({ hasText: /^8$/ })
    .click();
  const showDateBtn = page.locator('//button[@id="button-one"]');
  await showDateBtn.click();
  const dateMsg = page.locator('div[id="message-one"]');
  const actualText = await dateMsg.textContent();
  console.log(actualText);
  await page.waitForTimeout(8000);
});
