/*Special locators in playwright are built in locator methods such as:
getByRole(), getByText(), getByLabel() and getByPlaceholder() that 
helps us to locate elements using user facing properties and accessibiity information.
They make automation scripts more readable and maintainable.
  1. getByRole()
  2. getByText()
  3. getByLabel()
  4. getByPlaceholder()
  5. getByAltText()
  6. getByTitle()
  7. getByTestId()




*/
import { test, expect } from "@playwright/test";

test("getByRole()", async ({ page }) => {
  
  /* It is a special locator in playwright used to locate a webelement based on
  its accessible role.
  Syntax:
  page.getByRole('Role');
  page.getByRole('role', { name: "Accessible Name" })
  */
 const showMsgBtn = page.getByRole('button',{name: 'Show Message'});
});

test("getByText()", async ({ page }) => {
  
  /* It is a special locator in playwright used to locate a webelement based on
  the visible text displayed on the webpage
  Syntax:
  page.getByText('text');
  */
 const getTotalBtn = page.getByText('Get Total');
});

test("getByLabel()", async ({ page }) => {
  
  /* It is a special locator in playwright used to locate form elements such as inputfield,
  checkbox, radio buttons using their associated label text.
  Syntax:
  page.getByLabel('label');
  */
 const enterMsg = page.getByLabel('Enter Message');
});

test("getByPlaceholder()", async ({ page }) => {
  
  /* It is a special locator in playwright used to locate an input element,
   using its placeholder value.
  Syntax:
  page.getByPlaceholder('placeholder value');
  */
 const enterMsg = page.getByPlaceholder('Message');
});

test("getByAltText()", async ({ page }) => {
  
  /* It is a special locator in playwright used to locate an element using 
  its alt attribute.
  Syntax:
  page.getByAltText('Alt text');
  */
 const obsLogo = page.getByAltText('logo');
});

test("getByTitle()", async ({ page }) => {
  
  /* It is a special locator in playwright used to locate an element using 
  its title attribute element.
  Syntax:
  page.getByTitle('Title text');
  eg:  <button title="close'> show</button>
  */

 const title = page.getByTitle('close');
});

test("getByTestId()", async ({ page }) => {
  
  /* It is a special locator in playwright used to locate an element using 
  its testid attribute element.
  Syntax:
  page.getByTestId('test-id');
  eg:  <button data-testid="login-button">Login</button>
  */

 const testId = page.getByTestId('login-button');
});