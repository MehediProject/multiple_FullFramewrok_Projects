package pages;

import org.openqa.selenium.By;

import base.Base;

public class Page_EmployeeHomePage extends Base{
	// Locator for login button
	public static By empLoginBtn = By.xpath("//a[@href='elogin.php']");
	public static By custLoginBtn = By.xpath("//a[@href='clogin.php']");
	public static By homePageText = By.xpath("//h2[normalize-space()='Welcome Test']");
	public static By empLogoutBtnBy = By.xpath("//a[normalize-space()='Log Out']");

}
