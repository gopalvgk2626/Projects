package JWT.LMS.Util;

import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import javax.crypto.SecretKey;
import java.util.Base64; // This is the standard Java Base64 utility

public class KeyGenerator {
    public static void main(String[] args) {
        System.out.println("\n--- Generating JWT Secret Key for HS512 ---");
        // Generate a secure random key for HS512 algorithm
        SecretKey key = Keys.secretKeyFor(SignatureAlgorithm.HS512);

        // Encode the key bytes to a standard Base64 string
        String base64EncodedKey = Base64.getEncoder().encodeToString(key.getEncoded());

        System.out.println("Copy this entire string and paste into application.properties for 'jwt.secret':");
        System.out.println(base64EncodedKey);
        System.out.println("\n--- Make sure no extra spaces or characters are copied! ---\n");
    }
}