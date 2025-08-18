package step_definations.customer;

import io.cucumber.java.en.Given;
import pages.Page_CustomerHomePage;
import pages.Page_CustomerLoginPage;
import pages.Page_CustomerMyInfo;
import base.Base;
import io.cucumber.datatable.DataTable;

public class StepDefs_CustomerContactNumberModification extends Base{
	@Given("I want to login as a customer")
	public void i_want_to_login_as_a_customer(DataTable dataTable) {
		Page_CustomerLoginPage.loginAsCustomer(dataTable.cell(1, 0), dataTable.cell(1, 1));
	}

	@Given("I click in my profile menu")
	public void i_click_in_my_profile_menu() {
		click(Page_CustomerHomePage.menuMyProfile);
	}

	@Given("I clear contact numbers")
	public void i_clear_contact_numbers() throws InterruptedException {
		Thread.sleep(3000);
	    clear(Page_CustomerMyInfo.textContactNumber);
	}

	@Given("update contact number")
	public void update_contact_number() throws InterruptedException {
		Thread.sleep(3000);
	    sendkeys(Page_CustomerMyInfo.textContactNumber,"012-2345-65478" );
	}

	@Given("click in update info button")
	public void click_in_update_info_button() {
	    click(Page_CustomerMyInfo.buttonUpdateInfo);
	}
	@Given("I click in submit button")
	public void i_click_in_submit_button() {
	    click(Page_CustomerMyInfo.buttonSubmit);
	}
	@Given("i click in logout button")
	public void i_click_in_logout_button() {
	    click(Page_CustomerHomePage.buttonLogout);
	}
	

}
