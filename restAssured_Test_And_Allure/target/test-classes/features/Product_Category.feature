Feature: Category CRUD Functionality

@Sanity
Scenario: Category CRUD Tests
Given I Generate all test random value 
* I verify category id and name 
* I update category with Milk123 as category Name
* I verify Updated category name 
* I delete that category
* I verify category is Deleted
