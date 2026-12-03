Feature: Ecommerce Validation
@regression
Scenario: Placing order for a product in the shopping cart application.

Given the username "standard_user" and password "secret_sauce" and click on the login button
When the dashboard is displayed and the product "Sauce Labs Backpack" is added to cart and click on the button to move to mycart
Then the mycart is displayed and click on the checkout button
When the shipping details are entered and the continue button is clicked
Then the summary page is displayed
When the finish button is clicked
Then the product is ordered and we get a message - Thank you for your order!

@validation
Scenario Outline: Invalid login to shopping cart application

Given login to shopping cart application using invalid username "<username>" and password "<password>"
Then verify the error message displayed

Examples:
| username       | password     |
| standarduser   | secret_sauce |

