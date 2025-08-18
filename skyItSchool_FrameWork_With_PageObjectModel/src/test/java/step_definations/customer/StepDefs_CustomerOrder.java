package step_definations.customer;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import pages.Page_CustomerHomePage;
import pages.Page_CustomerLoginPage;
import pages.Page_OrderList;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import base.Base;
import io.cucumber.datatable.DataTable;

public class StepDefs_CustomerOrder extends Base{
	@Given("I logged in as customer")
	public void i_logged_in_as_customer( DataTable dataTable) {
		String actualMsg = Page_CustomerLoginPage.loginAsCustomer(dataTable.cell(1, 0), dataTable.cell(1, 1));
		assertEquals("Welcome David", actualMsg);
		System.out.println("Verification done");
	  
	}

	@When("I click on order list menu")
	public void i_click_on_order_list_menu() {
		click(Page_CustomerHomePage.menuOrderList);
	}

	@When("Verify total order count is greater than {int}")
	public void verify_total_order_count_is_greater_than(Integer maxCount) {
	    int totalOrderCount = getTotalElementsCount(Page_OrderList.orders);
	    assertTrue(totalOrderCount>maxCount);
	    System.out.println("Verification is done");
	}

}
