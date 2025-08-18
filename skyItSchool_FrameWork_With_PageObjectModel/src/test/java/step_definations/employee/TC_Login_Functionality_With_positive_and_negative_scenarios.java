package step_definations.employee;

import static org.junit.Assert.assertEquals;

import java.io.IOException;

import org.apache.poi.openxml4j.exceptions.InvalidFormatException;

import base.Base;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import pages.Page_EmployeeHomePage;
import pages.Page_EmployeeLogin;
import pages.Page_LandingPage;

public class TC_Login_Functionality_With_positive_and_negative_scenarios extends Base {

	@Given("I am in Chrome Browser")
	public void i_am_in_Chrome_Browser() {
		// driver.manage()
		String className = driver.getClass().toString(); // class org.openqa.selenium.chrome.ChromeDriver
		className = className.substring(className.lastIndexOf(".") + 1);
		assertEquals("ChromeDriver", className);
		System.out.println(className);

	}

	@When("I navigate to microtech site")
	public void i_navigate_to_microtech_site() {
		navigateURL(host);
	}

	@Then("Landing Page will appear")
	public void landing_Page_will_appear() {
		String text = getElementText(Page_LandingPage.welcomeText);
		System.out.println(text);
	}

	@Then("I click on Login Button")
	public void i_click_on_Login_Button() {
		// Click on Login button
		click(Page_LandingPage.menuLogin);
	}

	@Then("I enter User Id and Password from sheetname {string} and rownumber {int}")
	public void i_enter_User_Id_and_Password_from_sheetname_and_rownumber(String sheetName, Integer rowNumber)throws InvalidFormatException, IOException {
			
		testData = excelReader.getData(System.getProperty("user.dir") + "\\src\\test\\resources\\data\\loginData.xlsx",
				sheetName);

		String userId = testData.get(rowNumber).get("UserId");
		String password = testData.get(rowNumber).get("password");
		sendkeys(Page_EmployeeLogin.uName, userId);
		sendkeys(Page_EmployeeLogin.pswd, password);
	}

	@Then("Click on Login Button")
	public void click_on_Login_Button() throws InterruptedException {
		// Click on login button
		click(Page_EmployeeLogin.loginBtn);
		Thread.sleep(5000); // NEED TO REMOVE
	}

	@Then("the Home Page will appear")
	public void the_Home_Page_will_appear() throws InterruptedException {
		assertEquals("Welcome Test", getElementText(Page_EmployeeHomePage.homePageText));
		// Click on Logout button
		click(Page_EmployeeHomePage.empLogoutBtnBy);
	}

}
