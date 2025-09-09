package JWT.LMS;

import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import javax.crypto.SecretKey;
import java.util.Base64;

@SpringBootApplication
public class LmsApplication {

	public static void main(String[] args) {
		SpringApplication.run(LmsApplication.class, args);
	}
	public static void mainToGenerateJwtSecretKey(String[] args){
		System.out.println("\n--- Generating JWT Secret Key for HS512 ---");
		SecretKey key = Keys.secretKeyFor(SignatureAlgorithm.HS512);

		String base64EncodedKey = Base64.getEncoder().encodeToString(key.getEncoded());

		System.out.println("The JWT : " + base64EncodedKey);

	}

}
