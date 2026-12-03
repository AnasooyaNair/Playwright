/*
Absolute xpath - It starts with / , starts from the root node [ not recomended as it may break easily]
Relative xpath - It starts with // , starts anywhere from dom.
syntax of relative xpath- 
//tagname[@attribute='value']
*/

import { test, expect } from "@playwright/test";

test("relative xpath", async ({ page }) => {
  //tagname[@attribute='value']
  const entermsg = page.locator('//input[@id="single-input-field"');
  const message = page.locator('//button[@id="button-one"]');
  const enterValueA = page.locator('//input[@id="value-a"');
  const showSelectedValueBtn = page.locator('//button[@id="button-one"]');
  const firstName = page.locator('//input[@placeholder="First name"]');
});

test("text()", async ({ page }) => {
  //tagname[text()='value']
  const showMsgBtn = page.locator('//button[text()="Show Message"]');
  const getTotalBtn = page.locator('//button[text()="Get Total"]');
  const getFirstSelectedBtn = page.locator(
    '//button[text()="Get First Selected"]',
  );
  const getAllSelectedBtn = page.locator('//button[text()="Get All Selected"]');
  const showSelectedValueBtn = page.locator(
    '//button[text()="Show Selected Value"]',
  );
});

test("contains()", async ({ page }) => {
  //tagname[contains(@id,'value')]
  //tagname[contains(text(),'value')]
  const messageText = page.locator('//input[contains(@id,"single-input-field")]');
  const enterValueA = page.locator('//input[contains(@id,"value-a")]');
  const getTotalBtn = page.locator('//button[contains(@id,"button-two")]');
  const showMsgBtn = page.locator('//button[contains(text(),"Show Message")]');
  const autoCloseBtn = page.locator('//button[contains(text(),"Autoclosable success")]')
});

test("starts-with()", async ({ page }) => {
  //tagname[starts-with(@id,'value')]
  //tagname[starts-with(text(),'value')]
  const messageText = page.locator('//input[starts-with(@id,"single-input-field")]');
  const enterValueA = page.locator('//input[starts-with(@id,"value-a")]');
  const enterValueB = page.locator('//input[starts-with(@id,"value-b")]');
  const showMsgBtn = page.locator('//button[starts-with(text(),"Show Message")]');
  const getTotalBtn = page.locator('//button[starts-with(text(),"Get Total")]');
});

// if space is present in text then use contains instead of starts- with

test("and()", async ({ page }) => {
  //tagname[@attribute='value' and @attribute='value']
  //tagname[@attribute='value' and text()='value']
  const messageText = page.locator('//input[@class="form-control" and @id="single-input-field"]');
  const enterValueA = page.locator('//input[@type="text" and @id="value-a"]');
  const enterValueB = page.locator('//input[@type="text" and @id="value-b"]');
  const showMsgBtn = page.locator('//button[@type="button" and text()="Show Message"]');
  const getTotalBtn = page.locator('//button[@type="button" and text()="Get Total"]');
});