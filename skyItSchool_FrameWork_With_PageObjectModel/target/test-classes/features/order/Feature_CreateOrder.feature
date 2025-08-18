#Author: David Joe
#Feature: Customer Order
#User Story: NGAS-9874
#Scenario: Scenario 1 title

Feature: Order operations
  As a customer
  I want to buy products
  So that i can manage my cart

	
		Scenario: Create order by customer
			Given I logged in as customer
			|userId					|password|
			|david@gmail.com|1234		 |
			Then I click on order product menu
			And select product name
			Then enter order date
			And click order product button
			And click confirm order
			Then verify order status is confirmed
