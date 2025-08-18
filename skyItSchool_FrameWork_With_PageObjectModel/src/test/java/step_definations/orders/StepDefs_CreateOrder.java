package step_definations.orders;

import static org.junit.Assert.assertEquals;

import org.openqa.selenium.By;

import base.Base;
import io.cucumber.java.en.Then;
import pages.Page_CustomerHomePage;
import pages.Page_OrderList;
import pages.Page_OrderProduct;

public class StepDefs_CreateOrder extends Base{
	@Then("I click on order product menu")
	public void i_click_on_order_product_menu() {
		click(Page_CustomerHomePage.menuOrderProduct);
	}

	@Then("select product name")
	public void select_product_name() {
		selectByVisibleText(Page_OrderProduct.dropdownProdName,"Camera");
	}

	@Then("enter order date")
	public void enter_order_date() {
		sendkeys(Page_OrderProduct.textOrderDate,"05-16-2023");
	}

	@Then("click order product button")
	public void click_order_product_button() {
		click(Page_OrderProduct.buttonOrderProduct);
	}

	@Then("click confirm order")
	public void click_confirm_order() {
	    click(Page_OrderList.lastColumn);
	}

	@Then("verify order status is confirmed")
	public void verify_order_status_is_confirmed() {
	    String orderStatus = getElementText(By.xpath("//tr[last()]/td[6]"));
	    assertEquals("Confirmed", orderStatus);
	    System.out.println("verification done");
	}

}
