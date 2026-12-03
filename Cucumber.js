/**
 BDD - Behaviour driven development.
 BDD in playwright is an approach of writing test in a business readable form, usually using gherkin syntax such as
 given, when, then, and etc.
 Cucumber - It is a BDD framework or tool used to write test case in a simple, human readable language called gherkin.
 Main keywords in cucumber:
 1.Feature- Functionality being tested
 2.Scenario- Individual Test case
 3.Given- Pre condition
 4.When- Action
 5.Then- Expected Result
 6.And- Additional step

 Feature: Login Functionality

 Scenario: Login with valid credetial
 Given user is on the login page
 When user enters valid username and password
 And user clicks the login button
 Then user should see the home page.

 Folder Name - features
 File Name - login.feature

 login.feature - It is a feature file, it contains test scenarios, written in BDD format, using keywords like
 Feature, Scenario, When, Given, Then. It is written in simple english. Even non -technical users can understand.
 It describes application behaviour: It explains how login fn should work.

 Folder Name - step-definitions 
 File Name - login.steps.js

 login.steps.js - It is called a step-definition file, it contains the actual automation code for the each steps written 
 inside the feature file.
 

 Difference btw :      login.feature                and               login.steps.js

            Contains test scenario                                     Contains automation code
            written in english                                         written in JS
            easy for business users                                    easy for automation testers
            uses Given, When, Then etc                                 uses playwright + cucumber code


Cucumber Hooks:

1. BeforeAll - Runs only once before all scenarios.
2. AfterAll - Executes one time after all scenarios.
3. Before - This hook executes before each scenario
4. After - This hook executes after each scenario
5. BeforeStep - This hook executes before every step in a scenario
6. AfterStep - This hook executes after every step in a scenario


 */