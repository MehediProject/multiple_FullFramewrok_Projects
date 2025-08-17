package stepDefinitions;


import static io.restassured.RestAssured.*;
import static org.testng.Assert.assertEquals;

import java.util.HashMap;
import java.util.Random;

import org.json.JSONObject;
import org.junit.Test;
import org.testng.Assert;
import org.testng.annotations.BeforeTest;


import io.cucumber.java.en.Given;
import io.restassured.response.Response;
import io.restassured.response.ResponseBody;

public class Product_Category_Cucumber extends Hooks {
	//String categoreName;
	
	int id;
	
	@Given("I Generate all test random value")
	public void i_Generate_all_test_random_value() {
		 categoreName = "Test Category Name " + System.currentTimeMillis();

		HashMap<String,String>requestBody = new HashMap<String,String>();
		requestBody.put( "categoryName", categoreName);
		
		Response response=given()			
							.contentType("application/json")
							.body(requestBody)
							.when()
							.post("http://skyschooling.com:8081/api/productCategory")	;	
		                    //.then()
							//.statusCode(201)
							///.log().all();
	
		Assert.assertEquals(response.statusCode(), 201);
		System.out.println("Response statusCode :" +response.statusCode());
		System.out.println("Response statusLine :"+ response.statusLine());
		System.out.println("Response statusTime :"+ response.getTime());
		
		
		JSONObject  resBody =  new JSONObject (response.body().asString());
		
	    id  = resBody.getInt("id");
		
	
		
	}

	@Given("I verify category id and name")
	public void i_verify_category_id_and_name() {
		Response response =given()
				                .contentType("application/json")
								.when()
								.get("http://skyschooling.com:8081/api/productCategory/"+id);

		
		
		JSONObject  resBody =  new JSONObject (response.body().asString());
			
		
		System.out.println(resBody.getInt("id"));
		System.out.println(resBody.get("categoryName"));
				
		Assert.assertEquals( id , resBody.getInt("id"));
	    Assert.assertEquals( categoreName , resBody.get("categoryName"));
	
	    
}
	

	@Given("I update category with Milk123 as category Name")
	public void i_update_category_with_Milk123_as_category_Name() {
		
		HashMap<String,String> requestBody = new HashMap<String,String>();		
        requestBody.put("categoryName" , "Milk123");
		
		given()
		    .contentType("application/json") 
		    .body(requestBody)
    		.when()
    			.put("http://skyschooling.com:8081/api/productCategory/"+id)
    			.then()
    			.statusCode(200)
    			.log().all();

	}
	@Given("I verify Updated category name")
	public void i_verify_Updated_category_name() {
	Response response =	given()
			.contentType("application/json") 
			.when()
		    .get("http://skyschooling.com:8081/api/productCategory/"+id);	
		
	  JSONObject  resBody =  new JSONObject (response.body().asString());
	 	  
	  System.out.println("mahadi :"+resBody);	  
	  System.out.println("Name: "+ resBody.getString("categoryName"));	  
	  Assert.assertEquals("Milk123", resBody.getString("categoryName"));
	  
	  
	}

	@Given("I delete that category")
	public void i_delete_that_category() {
		given()
		.when()
		.delete("http://skyschooling.com:8081/api/productCategory/"+id)
		.then()
		.statusCode(204)
		.log().all();
	}

	@Given("I verify category is Deleted")
	public void i_verify_category_is_Deleted() {
		given()
		.when()
		.get("http://skyschooling.com:8081/api/productCategory/"+id)
		.then()
		.statusCode(404)
		.log().all();
	
	
	}

}
