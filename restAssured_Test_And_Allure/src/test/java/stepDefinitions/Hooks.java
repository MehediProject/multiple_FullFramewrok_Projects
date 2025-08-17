package stepDefinitions;

import java.util.Random;

import io.cucumber.java.Before;

public class Hooks {
  String categoreName;

	@Before
	void setup() {
	Random random = new Random();
    String characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890";
    StringBuilder usernameBuilder = new StringBuilder();
   
    for (int i = 0; i < 8; i++) {
        int index = random.nextInt(characters.length());
        usernameBuilder.append(characters.charAt(index));
    }

    categoreName = usernameBuilder.toString();
 
	}
	
}
