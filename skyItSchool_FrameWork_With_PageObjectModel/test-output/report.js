$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("file:src/test/resources/features/customer/Feature_CustomerContactNumberModification.feature");
formatter.feature({
  "name": "Customer Account Functionality",
  "description": "\tAs a Customer\n\tI want to login my account \n\tSo that I can manage my account",
  "keyword": "Feature"
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I want to login as a customer",
  "rows": [
    {},
    {}
  ],
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.i_want_to_login_as_a_customer(io.cucumber.datatable.DataTable)"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Verify Customer profile Functionality",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@tag1"
    }
  ]
});
formatter.step({
  "name": "I click in my profile menu",
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.i_click_in_my_profile_menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "click in update info button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.click_in_update_info_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I clear contact numbers",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.i_clear_contact_numbers()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "update contact number",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.update_contact_number()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click in submit button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.i_click_in_submit_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "i click in logout button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.i_click_in_logout_button()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I want to login as a customer",
  "rows": [
    {},
    {}
  ],
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.i_want_to_login_as_a_customer(io.cucumber.datatable.DataTable)"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "I want to make an order",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@tag2"
    }
  ]
});
formatter.step({
  "name": "I click on the order product menu",
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateNewOrder.i_click_on_the_order_product_menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I chose a product name",
  "keyword": "When "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateNewOrder.i_chose_a_product_name()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I enter the order date",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateNewOrder.i_enter_the_order_date()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click order product button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateNewOrder.i_click_order_product_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "i click in logout button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerContactNumberModification.i_click_in_logout_button()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/features/customer/Feature_CustomerLoginFunctionality.feature");
formatter.feature({
  "name": "Customer Login Functionality",
  "description": "\tAs a Customer\n\tI want to login my account\n\tSo that I can manage my Home Page",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "name": "Verify Customer Login Functionality Happy Path",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "I am in Landing Page http://it.microtechlimited.com",
  "keyword": "Given "
});
formatter.step({
  "name": "I Click on Login Menu",
  "keyword": "And "
});
formatter.step({
  "name": "Click on Customer Login Button",
  "keyword": "When "
});
formatter.step({
  "name": "Enter User Id as \"\u003cuserId\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "Password as \"\u003cpassword\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "I Click on Login Button",
  "keyword": "Then "
});
formatter.step({
  "name": "Verify that I am In Customer Home Page",
  "keyword": "And "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "userId",
        "password"
      ]
    },
    {
      "cells": [
        "david@gmail.com",
        "1234"
      ]
    }
  ]
});
formatter.scenario({
  "name": "Verify Customer Login Functionality Happy Path",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I am in Landing Page http://it.microtechlimited.com",
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerLoginFunctionality.i_am_in_Landing_Page_http_it_microtechlimited_com()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click on Login Menu",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerLoginFunctionality.i_click_on_Login_Menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Click on Customer Login Button",
  "keyword": "When "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerLoginFunctionality.click_on_Customer_Login_Button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Enter User Id as \"david@gmail.com\"",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerLoginFunctionality.enter_User_Id_as(java.lang.String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Password as \"1234\"",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerLoginFunctionality.password_as(java.lang.String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I Click on Login Button",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerLoginFunctionality.i_Click_on_Login_Button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Verify that I am In Customer Home Page",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerLoginFunctionality.verify_that_I_am_In_Customer_Home_Page()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/features/customer/Feature_CustomerOrder.feature");
formatter.feature({
  "name": "Customer Order Functionality",
  "description": "\tAs a customer\n\tI want to see my orders\n\tSo that i can manage my orders",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "Customer order total count test",
  "description": "",
  "keyword": "Scenario"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I logged in as customer",
  "rows": [
    {},
    {}
  ],
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerOrder.i_logged_in_as_customer(io.cucumber.datatable.DataTable)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click on order list menu",
  "keyword": "When "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerOrder.i_click_on_order_list_menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Verify total order count is greater than 100",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerOrder.verify_total_order_count_is_greater_than(java.lang.Integer)"
});
formatter.result({
  "error_message": "java.lang.AssertionError\r\n\tat org.junit.Assert.fail(Assert.java:87)\r\n\tat org.junit.Assert.assertTrue(Assert.java:42)\r\n\tat org.junit.Assert.assertTrue(Assert.java:53)\r\n\tat step_definations.customer.StepDefs_CustomerOrder.verify_total_order_count_is_greater_than(StepDefs_CustomerOrder.java:32)\r\n\tat ✽.Verify total order count is greater than 100(file:///C:/Atikur/workspace/skyItSchool_FrameWork_With_PageObjectModel/src/test/resources/features/customer/Feature_CustomerOrder.feature:13)\r\n",
  "status": "failed"
});
formatter.write("this is my failure message");
formatter.embedding("image/png", "embedded0.png", "Customer order total count test");
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/features/employee/TC_Login_Functionality_With_positive_and_negative_scenarios.feature");
formatter.feature({
  "name": "Login Functionalities",
  "description": "",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "name": "Login with valid Id and password",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "name": "I enter User Id and Password from sheetname \"\u003cSheetName\u003e\" and rownumber \u003cRowNumber\u003e",
  "keyword": "Then "
});
formatter.step({
  "name": "Click on Login Button",
  "keyword": "And "
});
formatter.step({
  "name": "the Home Page will appear",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "SheetName",
        "RowNumber"
      ]
    },
    {
      "cells": [
        "loginAuth",
        "0"
      ]
    },
    {
      "cells": [
        "loginAuth",
        "1"
      ]
    },
    {
      "cells": [
        "loginAuth",
        "2"
      ]
    }
  ]
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I am in Chrome Browser",
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_am_in_Chrome_Browser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I navigate to microtech site",
  "keyword": "When "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_navigate_to_microtech_site()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Landing Page will appear",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.landing_Page_will_appear()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click on Login Button",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_click_on_Login_Button()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Login with valid Id and password",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "name": "I enter User Id and Password from sheetname \"loginAuth\" and rownumber 0",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_enter_User_Id_and_Password_from_sheetname_and_rownumber(java.lang.String,java.lang.Integer)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Click on Login Button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.click_on_Login_Button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "the Home Page will appear",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.the_Home_Page_will_appear()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I am in Chrome Browser",
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_am_in_Chrome_Browser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I navigate to microtech site",
  "keyword": "When "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_navigate_to_microtech_site()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Landing Page will appear",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.landing_Page_will_appear()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click on Login Button",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_click_on_Login_Button()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Login with valid Id and password",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "name": "I enter User Id and Password from sheetname \"loginAuth\" and rownumber 1",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_enter_User_Id_and_Password_from_sheetname_and_rownumber(java.lang.String,java.lang.Integer)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Click on Login Button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.click_on_Login_Button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "the Home Page will appear",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.the_Home_Page_will_appear()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.background({
  "name": "",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I am in Chrome Browser",
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_am_in_Chrome_Browser()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I navigate to microtech site",
  "keyword": "When "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_navigate_to_microtech_site()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Landing Page will appear",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.landing_Page_will_appear()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click on Login Button",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_click_on_Login_Button()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Login with valid Id and password",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "name": "I enter User Id and Password from sheetname \"loginAuth\" and rownumber 2",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.i_enter_User_Id_and_Password_from_sheetname_and_rownumber(java.lang.String,java.lang.Integer)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "Click on Login Button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.click_on_Login_Button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "the Home Page will appear",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.employee.TC_Login_Functionality_With_positive_and_negative_scenarios.the_Home_Page_will_appear()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/features/order/Feature_CreateOrder.feature");
formatter.feature({
  "name": "Order operations",
  "description": "  As a customer\n  I want to buy products\n  So that i can manage my cart",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "Create order by customer",
  "description": "",
  "keyword": "Scenario"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "I logged in as customer",
  "rows": [
    {},
    {}
  ],
  "keyword": "Given "
});
formatter.match({
  "location": "step_definations.customer.StepDefs_CustomerOrder.i_logged_in_as_customer(io.cucumber.datatable.DataTable)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I click on order product menu",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateOrder.i_click_on_order_product_menu()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "select product name",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateOrder.select_product_name()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "enter order date",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateOrder.enter_order_date()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "click order product button",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateOrder.click_order_product_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "click confirm order",
  "keyword": "And "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateOrder.click_confirm_order()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "verify order status is confirmed",
  "keyword": "Then "
});
formatter.match({
  "location": "step_definations.orders.StepDefs_CreateOrder.verify_order_status_is_confirmed()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
});