import { test, expect } from "@playwright/test";

/* In playwright alerts are handled using the dialog event
 3 types of alert are present.
 1. Simple alert - Displays a message with OK button.
 2. Confirm alert - Displays message with OK and Cancel Button
 3. Prompt alert - Displays a message with a text input field , Ok and Cancel buttons.
 */

test("Simple alert handling", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/javascript-alert.php");
  page.on("dialog", async (dialog) => {
    // on is used as a listener for events. When an alert appears , run this function.
    // 'dialog' -- dialog event- used to detect or listen when an alert appears.
    //  (dialog) -- dialog object- used to handle or control the alert.
    expect(dialog.message()).toBe("I am a Javascript alert box!"); // optional validation
    console.log(dialog.message());
    console.log(dialog.type());
    await dialog.accept();
  });
  const clickmeBtn = page.locator('button[onClick="jsAlert()"]');
  await clickmeBtn.click();
  await page.waitForTimeout(8000);
});
//page.on('dialog') - listen  for an alert pop up.
//dialog.accept() - click ok
//dialog.message() - get the pop up message
//dialog.dismiss() - click cancel
//dialog.type() - gets the dialog type.

test("Confirm alert handling", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/javascript-alert.php");
  page.on("dialog", async (dialog) => {
    // Verify dialog message
    expect(dialog.message()).toBe("Press a button!");
    console.log(dialog.message());
    console.log(dialog.type());

    // Click Cancel
    await dialog.dismiss();
  });
  const clickConBtn = page.locator('button[onClick="jsConfirm()"]');
  await clickConBtn.click();
  await page.waitForTimeout(8000);
});

test("Prompt alert handling", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/javascript-alert.php");
  page.on("dialog", async (dialog) => {
    expect(dialog.message()).toBe("Please enter your name");
    console.log(dialog.message());
    console.log(dialog.type());
    await dialog.accept("Anasooya");
  });
  const clickPrmBtn = page.locator('button[onClick="jsPrompt()"]');
  await clickPrmBtn.click();
  await page.waitForTimeout(8000);
});
