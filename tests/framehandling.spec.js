/** 
A Frame is an html document embedded inside another webpage, usually through an iframe element.

Q. How do you handle frames in playwright?
We can use page.frameLocator() to elements inside an iframe and perform actions such as clicking, filling text and validating text.

q. What is the diff btwn page.locator() and page.frameLocator()?
page.locator()-  locate elements in the main page.
page.frameLocator()- late elements inside an iframe.

*/
import { test, expect } from "@playwright/test";

test("Frame handling", async ({ page }) => {
    await page.goto('https://demoqa.com/frames');
    const framePage = page.frameLocator('#frame1');
    console.log(await framePage.locator('#sampleHeading').textContent());
    await page.waitForTimeout(3000);

});
