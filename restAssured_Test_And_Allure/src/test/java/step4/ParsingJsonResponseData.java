package step4;

import static io.restassured.RestAssured.*;
import static io.restassured.matcher.RestAssuredMatchers.*;
import static org.hamcrest.Matchers.*;
import org.json.JSONArray;
import org.json.JSONObject;
import org.testng.Assert;
import org.testng.annotations.Test;
import io.restassured.http.ContentType;
import io.restassured.response.Response;


public class ParsingJsonResponseData {

	@Test(priority = 1)
	void testJsonResponse() {

		// Approach1
		given().contentType(ContentType.JSON)

				.when().get("http://skyschooling.com:8081/api/v01/product/all")

				.then() // this is one approach for validate
						// we can do minimum or limited validation in then section but using respone
						// variable,we can do more number of validation
				.statusCode(200).header("Content-Type", "application/json")
				.body("[3].category.categoryName", equalTo("Fruit Plants"));

		// Approach2

		Response res = given() // if we getting respose of the variable(res) we can do more number of
								// validation
				.contentType(ContentType.JSON)

				.when().get("http://skyschooling.com:8081/api/v01/product/all");

		Assert.assertEquals(res.getStatusCode(), 200); // this is another approach for validate using testNG assertion
		Assert.assertEquals(res.header("Content-Type"), "application/json");
		
		JSONObject  resBody =  new JSONObject (res.body().asString());
		
		// USING JSON path we have to use specifiq field
		// get method return the value of object format so we can't validate
		// because we want excetly primitive value . so we convert string format using
		// toString method
		//String categoryName = res.jsonPath().get("[3].category.categoryName").toString();
		
		String categoryName = resBody.get("categoryName").toString();
		
		Assert.assertEquals(categoryName, "MicroTec plant");
	
		System.out.println(categoryName);
		
	}

	@Test(priority = 1)
	void testJsonResponseBodyData() {
		// Approach2
		Response res = given() // if we getting respose of the variable(res) we can do more number of
								// validation
				.contentType(ContentType.JSON).when().get("https://reqres.in/api/users?page=2");

		JSONObject jsonResponseBody = new JSONObject(res.body().asString());
		boolean status=false;
		for (int i = 0; i < jsonResponseBody.getJSONArray("data").length(); i++) {
			String name = jsonResponseBody.getJSONArray("data").getJSONObject(i).get("email").toString();
			//System.out.println(name);
			if(name.equals("michael.lawson@reqres.in")) {
				status= true;
				break;
			}
		}
		Assert.assertEquals(status, true);

	}

	@Test(priority = 1)
	void testJsonResponseBodyDataProductPrice() {
		// Approach2
		Response res = given() // if we getting respose of the variable(res) we can do more number of
								// validation
				.contentType(ContentType.JSON).when().get("http://skyschooling.com:8081/api/v01/product/all");

		// Get your Json Array
		JSONArray itemArray = new JSONArray(res.body().asString()); // Here is your response...

		int i = 0;
		double totalPrice=0;
		while (i < itemArray.length()) {
			JSONObject prodprice = itemArray.getJSONObject(i);
		    Double itemPrice = prodprice.getDouble("unitPrice");
		    System.out.println("prod price is "+ itemPrice);
		    totalPrice =totalPrice+itemPrice;
		    i++;	
		}
		System.out.println("total price is "+ totalPrice);
		Assert.assertEquals(totalPrice, 109155.62000000001);
	}

	@Test(priority = 1)
	void testJsonResponseBodyDataProduct() {
		// Approach2
		Response res = given() // if we getting respose of the variable(res) we can do more number of
								// validation
				.contentType(ContentType.JSON).when().get("http://skyschooling.com:8081/api/v01/product/all");

		// Get your Json Array
		JSONArray itemArray = new JSONArray(res.body().asString()); // Here is your response...

		int i = 0;
		while (i < itemArray.length()) {
			JSONObject sku = itemArray.getJSONObject(i);
			// String itemName = sku.getString("sku");
			String itemName = sku.getJSONObject("category").get("categoryName").toString();
			System.out.println(itemName);
			i++;
		}

	}

	@Test(priority = 1)
	void testJsonResponseBodyDataProdCategory() {
		// Approach2
		Response res = given() // if we getting respose of the variable(res) we can do more number of
								// validation
				.contentType(ContentType.JSON).when().get("http://skyschooling.com:8081/api/productCategory");

		// Get your Json Array
		JSONArray itemArray = new JSONArray(res.body().asString()); // Here is your response...

		int i = 0;
		while (i < itemArray.length()) {
			JSONObject categoryName = itemArray.getJSONObject(i);
			String itemName = categoryName.getString("categoryName");
			System.out.println(itemName);
			i++;
		}

		// Get your Json Array
		//JSONArray itemArray = new JSONArray(res.body().asString()); // Here is your response...
		
		// Get your first Element from your array
		// JSONObject firstItem = itemArray.getJSONObject(0); // That would be "name":"abc", "description":"Data" etc...

		// Access any value on your jsonObject
		// String itemName = firstItem.getString("sku");
		// System.out.println(itemName);

	}

}
