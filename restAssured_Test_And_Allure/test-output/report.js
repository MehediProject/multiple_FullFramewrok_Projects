$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("file:src/test/resources/features/Product_Category.feature");
formatter.feature({
  "name": "Category CRUD Functionality",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "Category CRUD Tests",
  "description": "",
  "keyword": "Scenario",
  "tags": [
    {
      "name": "@Sanity"
    }
  ]
});
formatter.step({
  "name": "I Generate all test random value",
  "keyword": "Given "
});
formatter.match({
  "location": "stepDefinitions.Product_Category_Cucumber.i_Generate_all_test_random_value()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify category id and name",
  "keyword": "* "
});
formatter.match({
  "location": "stepDefinitions.Product_Category_Cucumber.i_verify_category_id_and_name()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I update category with Milk123 as category Name",
  "keyword": "* "
});
formatter.match({
  "location": "stepDefinitions.Product_Category_Cucumber.i_update_category_with_Milk123_as_category_Name()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify Updated category name",
  "keyword": "* "
});
formatter.match({
  "location": "stepDefinitions.Product_Category_Cucumber.i_verify_Updated_category_name()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I delete that category",
  "keyword": "* "
});
formatter.match({
  "location": "stepDefinitions.Product_Category_Cucumber.i_delete_that_category()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify category is Deleted",
  "keyword": "* "
});
formatter.match({
  "location": "stepDefinitions.Product_Category_Cucumber.i_verify_category_is_Deleted()"
});
formatter.result({
  "status": "passed"
});
});