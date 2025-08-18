package pages;

import org.openqa.selenium.By;

public class Page_CustomerHomePage {
	public static By labelTextMessage = By.xpath("//h2[2]");
	public static By menuOrderProduct = By.linkText("Order Product");
	public static By menuOrderList = By.linkText("Order List");
	public static By menuMyProfile = By.xpath("//a[text()='My Profile']");
	public static By buttonLogout = By.xpath("//a[text()='Log Out']");
}
