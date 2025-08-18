package pages;

import org.openqa.selenium.By;

import base.Base;

public class Page_EmployeeLogin extends Base {
	public static By uName = By.name("mailuid");

	// Locator for password field
	public static By pswd = By.name("pwd");

	// Locator for login button
	public static By loginBtn = By.name("login-submit");
	
	public static By emphomepage= By.xpath("//h2[text()='Welcome Test ']");


}
