package stepDefinitions;

import java.util.Random;

public class Roiugh {

	public static void main(String[] args) {
		Random random = new Random();

		int r = random.nextInt(10001);
		
		System.out.println("cat name :" + generateString_OnlyChar(10) );
		System.out.println("cat name :" + generateString_AlphaNumeric(17) );
	}
	
	
	
	static String generateString_OnlyChar(int n) {
		Random rand = new Random();
	    String c = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
	    StringBuilder string = new StringBuilder();
	    for (int i = 0; i < n; i++) {
	        int index = rand.nextInt(c.length());
	        string.append(c.charAt(index));
	    }
	    return string.toString();
	}
	
	static String generateString_AlphaNumeric(int n) {
		Random rand = new Random();
	    String c = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
	    StringBuilder string = new StringBuilder();
	    for (int i = 0; i < n; i++) {
	        int index = rand.nextInt(c.length());
	        string.append(c.charAt(index));
	    }
	    return string.toString();
	}	
	static long generateNumber(int n) {
		Random rand = new Random();
	    String c = "123456789";
	    StringBuilder string = new StringBuilder();
	    for (int i = 0; i < n; i++) {
	        int index = rand.nextInt(c.length());
	        string.append(c.charAt(index));
	    }
	    return  Long.parseLong(string.toString());
	}
	
	
	

}
