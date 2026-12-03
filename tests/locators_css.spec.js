/*
In playwright a webelement is a element on a webpage that we want to interact with, such 
as button, textbox, checkbox, radiobutton etc.

How to handle webelements in playwright?
1. locator() - locate an element.
2. fill() - to enter text
3. click() - to click a button
4. textContent() - to get text
5. check() - To select a checkbox/ radio button

WebElement declaration syntax-

const webElementName = page.locator("value");

Locator Types:

1. General Locators- CSS, Xpath
2. Special Locators- 
  1. getByRole()
  2. getByText()
  3. getByLabel()
  4. getByPlaceholder()
  5. getByTestId()
  6. getByAltText()
  7. getByTitle()

  CSS Selector - It is a way of identifying an html element using its tag, id, class or
  attributes. 
  In playwright we commonly use CSS selector with page.locator() to locate elements
  and perform actions such as fill(), click() and check() etc.
  Syntax-
  ID - #id
  class- .class
  tag and Attribute - tagname[attribute = "value"]


*/
import { test, expect } from "@playwright/test";

test("locator-css selector", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/simple-form-demo.php");
  const message = page.locator("#single-input-field");
  await message.fill("Anasooya");
  const showMessageBtn = page.locator("#button-one");
  await showMessageBtn.click();
  console.log(message);
  await page.waitForTimeout(3000);
});

test("css-id", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/simple-form-demo.php");
  const message = page.locator("#single-input-field");
  const showMessageBtn = page.locator("#button-one");
  const firstName = page.locator("#validationCustom01");
  const lastName = page.locator("#validationCustom02");
  const userName = page.locator("#validationCustomUsername");
});

test("css-class", async ({ page }) => {
  const datePicker = page.locator(".form-control");
  const enterDate = page.locator(".form-control datepicker");
  const termsAndConditions = page.locator(".form-check-input");
  const declarationCheck = page.locator(".form-check-label");
  const selectAllBtn = page.locator(".btn btn-primary");
});

test("css-tag and attribute", async ({ page }) => {
  const message = page.locator('input[placeholder="Message"]');
  const enterValueA = page.locator('input[placeholder="Enter Value"]');
  const enterValueB = page.locator('input[id="value-b"]');
  const userName = page.locator('input[placeholder="Username"]');
  const submitForm = page.locator('button[type="submit"]');
});

