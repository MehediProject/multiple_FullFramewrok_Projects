$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("file:src/test/resources/features/CustomerLoginFunctionality.feature");
formatter.feature({
  "name": "Customer login functionality",
  "description": " // @Sanity",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "Verify Customer Home Page slogan Welcome david",
  "description": "",
  "keyword": "Scenario"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I am in landing page",
  "keyword": "Given "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_am_in_landing_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click on Login menu",
  "keyword": "When "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_click_on_login_menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Click on Customer Login",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.click_on_customer_login()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Enter User Id",
  "keyword": "Then "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.enter_user_id()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Enter Password",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_enter_password()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click on Login Button",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_click_on_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Verify that I am in Home Page Slogan Welcome David",
  "keyword": "Then "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.verify_that_i_am_in_home_page_slogan_welcome_david()"
});
formatter.result({
  "error_message": "org.opentest4j.AssertionFailedError: Locator expected to have text: Welcome Davidd\nReceived: Welcome David\n\nCall log:\nLocator.expect with timeout 5000ms\nwaiting for locator(\"xpath\u003d//*[@id\u003d\u0027divimg\u0027]/div/h2[2]\")\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\n  locator resolved to \u003ch2\u003eWelcome David\u003c/h2\u003e\n  unexpected value \"Welcome David\"\r\n\tat com.microsoft.playwright.impl.AssertionsBase.expectImpl(AssertionsBase.java:73)\r\n\tat com.microsoft.playwright.impl.AssertionsBase.expectImpl(AssertionsBase.java:50)\r\n\tat com.microsoft.playwright.impl.AssertionsBase.expectImpl(AssertionsBase.java:41)\r\n\tat com.microsoft.playwright.impl.LocatorAssertionsImpl.hasText(LocatorAssertionsImpl.java:214)\r\n\tat com.microsoft.playwright.assertions.LocatorAssertions.hasText(LocatorAssertions.java:1442)\r\n\tat base.Base.assertion(Base.java:39)\r\n\tat stepDefinition.CustomerLoginFunctionality.verify_that_i_am_in_home_page_slogan_welcome_david(CustomerLoginFunctionality.java:32)\r\n\tat ✽.Verify that I am in Home Page Slogan Welcome David(file:///D:/Playwright_Project_May23/Class_38_playwright_With_Cucumber_allureReport\u0026Screenshot/src/test/resources/features/CustomerLoginFunctionality.feature:12)\r\n",
  "status": "failed"
});
formatter.write("this is my failure message");
formatter.embedding("image/png", "embedded0.png", "Verify Customer Home Page slogan Welcome david");
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/features/CustomerOrderFunctionality.feature");
formatter.feature({
  "name": "Customer Order Functionality",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "Create Product Order",
  "description": "",
  "keyword": "Scenario"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I am in landing page",
  "keyword": "Given "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_am_in_landing_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click on Login menu",
  "keyword": "When "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_click_on_login_menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Click on Customer Login",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.click_on_customer_login()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Enter User Id",
  "keyword": "Then "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.enter_user_id()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Enter Password",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_enter_password()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click on Login Button",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_click_on_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click Customer Product Menu",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginOrderFunctionality.i_click_customer_product_menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Select Product Name",
  "keyword": "Then "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginOrderFunctionality.select_product_name()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Input Order Date",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginOrderFunctionality.input_order_date()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click Order Submit Button",
  "keyword": "Then "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginOrderFunctionality.i_click_order_submit_button()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/features/EmpLoginFunctionality.feature");
formatter.feature({
  "name": "Employee Login Functionality",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "Verify Employee ID and Slogan",
  "description": "",
  "keyword": "Scenario"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I am in landing page",
  "keyword": "Given "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_am_in_landing_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click on Login menu",
  "keyword": "When "
});
formatter.match({
  "location": "stepDefinition.CustomerLoginFunctionality.i_click_on_login_menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click on EMP Login",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.EMPLoginFunctionality.i_click_on_emp_login()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Enter user Id",
  "keyword": "Then "
});
formatter.match({
  "location": "stepDefinition.EMPLoginFunctionality.enter_user_id()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Enter user Pass",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.EMPLoginFunctionality.enter_user_pass()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click on EMP Login Button",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.EMPLoginFunctionality.i_click_on_emp_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "verify EMP Id",
  "keyword": "Then "
});
formatter.match({
  "location": "stepDefinition.EMPLoginFunctionality.verify_emp_id()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "verify EMP Home page Slogan",
  "keyword": "And "
});
formatter.match({
  "location": "stepDefinition.EMPLoginFunctionality.verify_emp_home_page_slogan()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
});