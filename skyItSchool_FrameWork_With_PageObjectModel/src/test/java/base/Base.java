package base;
import java.io.FileInputStream;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.Select;

import utils.ExcelReader;
public class Base {
	public static FileInputStream fis;
	public static Properties config;
	public static WebDriver driver; //default
	public static String host;
	public static ExcelReader excelReader;
	public static List<Map<String, String>> testData;
	
	
	public static void navigateURL(String url) {
		driver.get(url);
	}
	
	public static void click(By locator) {
		driver.findElement( locator ).click();
	}
	
	public static void clear(By locator) {
		driver.findElement( locator ).clear();
	}
	
	
	public static void sendkeys(By locator, String value) {
		driver.findElement( locator ).sendKeys( value  );
	}
	
	public static String getElementText(By locator) {
		//Get the Text of that Element (H3) Online Access
		WebElement element =  driver.findElement( locator );
		//get the text of that element
		String s = element.getText();	
		return s;
	}
	public static void mouseHover(By by) {
		WebElement hovEle = driver.findElement(by);
		Actions act = new Actions(driver);
		act.moveToElement(hovEle).build().perform();
		act.contextClick();
		
	}
	public static int getTotalElementsCount(By locator) {
	    List<WebElement> webElements = driver.findElements( locator );
	    int totalCount = webElements.size();		
		return totalCount;
	}
	public static String getAttributeValue(By locator,String attributeName) {
		//Get the Text of that Element (H3) Online Access
		WebElement element = driver.findElement( locator );
		//get the text of that element
		String s = element.getAttribute(attributeName);	
		return s;
	}
	
	public static void dropdownMenu(By locator,String value) {
		Select sec = new Select(driver.findElement(locator));
		sec.selectByValue(value);
	}
	
	public static void selectByVisibleText(By locator,String TextValue) {
		Select sec = new Select(driver.findElement(locator));
		sec.selectByVisibleText(TextValue);
	}
	public static void selectByIndex(By locator,int indexValue) {
		Select sec = new Select(driver.findElement(locator));
		sec.selectByIndex(indexValue);
	}

}