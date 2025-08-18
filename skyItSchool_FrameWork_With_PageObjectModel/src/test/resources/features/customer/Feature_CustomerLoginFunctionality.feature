

Feature: Customer Login Functionality
	As a Customer
	I want to login my account
	So that I can manage my Home Page


  Scenario Outline: Verify Customer Login Functionality Happy Path
    Given I am in Landing Page http://it.microtechlimited.com
    And I Click on Login Menu
    When Click on Customer Login Button
    And Enter User Id as "<userId>"
    And Password as "<password>"
    Then I Click on Login Button
    And Verify that I am In Customer Home Page

    Examples:
      | userId 				  |password|
      | david@gmail.com |1234 	 | 
      
