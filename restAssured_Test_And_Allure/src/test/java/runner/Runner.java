package runner;

import org.junit.runner.RunWith;

import io.cucumber.junit.Cucumber;
import io.cucumber.junit.CucumberOptions;

@RunWith(Cucumber.class)  //annotation
@CucumberOptions(  
		features={"src/test/resources/features"},   
		glue={"stepDefinitions"},
		monochrome = true,
		dryRun = false,
		tags = "@Sanity",
		plugin = {"pretty", "html:test-output", "json:target/cucumber-report/cucumber.json" }
		
		)        
public class Runner {

}
