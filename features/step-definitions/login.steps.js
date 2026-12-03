//import { Given, When, Then} from '@cucumber/cucumber';
const {Given, When, Then} = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test')
//import { chromium } from '@playwright/test'; // It is the browser engine use to launch chrome like browsers
let browser;
let page;

Given('user is on the login page', async function(){
    browser = await chromium.launch({headless : false});
    page = await browser.newPage(); // this line opens a new browser tab.
    await page.goto("https://www.saucedemo.com/");
})
When('user enters valid username and password', async function () {
    const username = page.locator("#user-name");
    await username.fill("standard_user");
    const password = page.locator("#password");
    await password.fill("secret_sauce");
    const loginBtn = page.locator("#login-button");
    await loginBtn.click();
})
Then('user should be logged in', async function () {
    await page.locator('.inventory_item').first().isVisible();
  
})