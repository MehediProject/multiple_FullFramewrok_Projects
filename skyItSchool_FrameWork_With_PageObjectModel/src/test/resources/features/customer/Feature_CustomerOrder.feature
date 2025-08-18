

Feature: Customer Order Functionality
	As a customer
	I want to see my orders
	So that i can manage my orders
	
	Scenario: Customer order total count test
		Given I logged in as customer
		|userId					|password|
		|david@gmail.com|1234		 |
		When I click on order list menu
		And Verify total order count is greater than 10

#@tag
#Feature: Title of your feature
  #I want to use this template for my feature file
#
  #@tag1
  #Scenario: Title of your scenario
    #Given I want to write a step with precondition
    #And some other precondition
    #When I complete action
    #And some other action
    #And yet another action
    #Then I validate the outcomes
    #And check more outcomes
#
  #@tag2
  #Scenario Outline: Title of your scenario outline
    #Given I want to write a step with <name>
    #When I check for the <value> in step
    #Then I verify the <status> in step
#
    #Examples: 
      #| name  | value | status  |
      #| name1 |     5 | success |
      #| name2 |     7 | Fail    |
