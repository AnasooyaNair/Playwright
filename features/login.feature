Feature: Login Functionality
@login
Scenario: Login with valid credentials

Given user is on the login page
When user enters valid username and password
Then user should be logged in