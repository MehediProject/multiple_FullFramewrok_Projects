
Feature: Customer Account Functionality
	As a Customer
	I want to login my account 
	So that I can manage my account
	
Background: 
	Given I want to login as a customer
	|userId					|password|
	|david@gmail.com|1234		 |
	
	
  @tag1
  Scenario: Verify Customer profile Functionality
    Given I click in my profile menu
    And click in update info button
    And I clear contact numbers
    And update contact number
    And I click in submit button
    And i click in logout button
    
    @tag2
    Scenario: I want to make an order
    Given I click on the order product menu
    When I chose a product name
    And I enter the order date
    And I click order product button
    And i click in logout button
    