package pages;

import org.openqa.selenium.By;

public class Page_OrderList {
	public static By orders = By.xpath("//tr");
	public static By lastOrder = By.xpath("//tr[last()]");
	public static By lastColumn = By.xpath("//tr[last()]/td[last()]/a");

}
