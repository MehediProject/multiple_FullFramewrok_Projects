package pages;

import org.openqa.selenium.By;

import base.Base;

public class Page_CustomerLoginPage extends Base{
	//Locators
	public static By menuCustomerLogin = By.xpath("//a[@href='clogin.php']");
	public static By textUserId = By.name("mailuid");
	public static By textPassword = By.name("pwd");
	public static By buttonCustomerLogin = By.name("login-submit");
	
	//Actions
	public static String loginAsCustomer(String userId, String password) {
		navigateURL(host);
		click(Page_LandingPage.menuLogin);
		click(Page_CustomerLoginPage.menuCustomerLogin);
		sendkeys(Page_CustomerLoginPage.textUserId, userId);
		sendkeys(Page_CustomerLoginPage.textPassword, password);
		click(Page_CustomerLoginPage.buttonCustomerLogin);
		String welcomeMsg = getElementText(Page_CustomerHomePage.labelTextMessage);
		return welcomeMsg;
	
		
	}
}
