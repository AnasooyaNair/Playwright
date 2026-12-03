import { test, expect } from '@playwright/test'; 
/* test - used to create test create, expect - used for validation 
 @playwright/test -official playwright test runner package used to write, execute and validate test case.

 */
/*fixture is a reusable setup function.
context fixture - A fresh browser session (like incognito)- means a clean browser environment
with no cookies or histories
page fixture - A single browser tab.
*/
test('url launching', async({browser})=>{
    const context = await browser.newContext();// used to create a new browser context(new browser session)
    const page = await context.newPage();// use to create a new tab or page.
    await page.goto('https://selenium.qabible.in/index.php');
    await page.waitForTimeout(3000);
})

test('shortcut', async({page})=>{
  await page.goto('https://selenium.qabible.in/index.php');
  await page.waitForTimeout(3000);
})

test('get page title', async({page})=>{
  await page.goto('https://selenium.qabible.in/index.php');
  const title = await page.title();
  console.log(title);
  await page.waitForTimeout(3000);
})

test('get url', async({page})=>{
  await page.goto('https://selenium.qabible.in/index.php');
  const url = page.url();
  console.log(url);
  await page.waitForTimeout(3000);
})
