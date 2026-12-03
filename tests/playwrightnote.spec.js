/** 
 Playwright is an open source automation testing framework developed by
 Microsoft.
 It is mainly used to automate and test web applications.
 Playwright can automate:
 Web browsers, Mouse Actions(click, hover, right click, drag and drop),
 Forms and input fields, Multiple windows or tabs, Alerts or dialogs,
 Frames,Assertions, API Testing, Visual Testing.
 Browsers: Chromium,Firefox,Webkit
 Languages: JS,TS,JAVA,Python,.NET

 playwright.config.js
 It is the central configuration file in a playwright project
 It is used to manage settings such as test directory, browser,timeout,screenshot,video,report and other test execution options.


 Feature                  Selenium                      playwright
               browser automation tool             modern browser automation framework
languages      Java, Python, JS, C#, Ruby          JS,TS,JAVA,Python,.NET
browsers       Chrome,Firefox,Edge, Safari        Chromium,Firefox,Webkit
speed             slower                            generally faster
Auto-waiting   not built in for all operations      Built In
Wait Handling  Explicit, Implicit , Fluent waits   Automatic waiting plus explicit wait when reqd
locators       ID,Name, ClassName, Xpath, CSS etc  General locators + special locators
Screenshot     Requires addition set up            Built In
Video rec      Requires addition set up            Built In

Design Pattern 
Page Object Model(POM)
POM stands for page object model.
It is a design pattern used in playwright automation testing to organise code,
reduce duplication, and make test scripts easier to maintain.

Why do we use POM?

Suppose we are testing the sauce demo website,
we need to test login with valid credentials,invalid credentials etc.
without POM, we might write the same locators and login steps repeatedky in every test cases.
with POM, we write the locators and reusable methods in one page class and call them from multiple test cases.

Advantages:
Code reusablility
Less code duplication
Easy Maintainance
Better code organisation
Easier to manage large automation projects.


Example: Login
LoginPage.js- page class containing locators and reusable methods.
Login.spec.js- test class containing test cases and validations.




*/