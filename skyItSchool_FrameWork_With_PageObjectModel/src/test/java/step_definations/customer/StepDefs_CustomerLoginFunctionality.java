package step_definations.customer;

import static org.junit.Assert.assertEquals;

import base.Base;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import pages.Page_CustomerHomePage;
import pages.Page_CustomerLoginPage;
import pages.Page_LandingPage;

public class StepDefs_CustomerLoginFunctionality extends Base{
	@Given("I am in Landing Page http:\\/\\/it.microtechlimited.com")
	public void i_am_in_Landing_Page_http_it_microtechlimited_com() {
	    navigateURL(host);
	}

	@When("I Click on Login Menu")
	public void i_click_on_Login_Menu() {
		click(Page_LandingPage.menuLogin);
	}

	@When("Click on Customer Login Button")
	public void click_on_Customer_Login_Button() {
		click(Page_CustomerLoginPage.menuCustomerLogin);
	}

	@When("Enter User Id as {string}")
	public void enter_User_Id_as(String userId) {
		sendkeys(Page_CustomerLoginPage.textUserId, userId);
	}

	@When("Password as {string}")
	public void password_as(String password) {
		sendkeys(Page_CustomerLoginPage.textPassword, password);
	}

	@Then("I Click on Login Button")
	public void i_Click_on_Login_Button() {
		click(Page_CustomerLoginPage.buttonCustomerLogin);
	}

	@Then("Verify that I am In Customer Home Page")
	public void verify_that_I_am_In_Customer_Home_Page() {
		String welcomeMsg = getElementText(Page_CustomerHomePage.labelTextMessage);
		assertEquals("Welcome David", welcomeMsg);
		System.out.println("Verification done");
	}

}
