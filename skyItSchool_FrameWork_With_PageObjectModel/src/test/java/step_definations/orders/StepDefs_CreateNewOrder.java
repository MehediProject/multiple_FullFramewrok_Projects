package step_definations.orders;

import base.Base;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import pages.Page_CustomerHomePage;
import pages.Page_OrderProduct;

public class StepDefs_CreateNewOrder extends Base{
	@Given("I click on the order product menu")
	public void i_click_on_the_order_product_menu() {
	    click(Page_CustomerHomePage.menuOrderProduct);
	}

	@When("I chose a product name")
	public void i_chose_a_product_name() {
		selectByVisibleText(Page_OrderProduct.dropdownProdName,"Tshirt");
	}

	@When("I enter the order date")
	public void i_enter_the_order_date() {
	    sendkeys(Page_OrderProduct.textOrderDate, "05-17-2023");
	}

	@When("I click order product button")
	public void i_click_order_product_button() {
	    click(Page_OrderProduct.buttonOrderProduct);
	}

}
