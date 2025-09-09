package JWT.LMS.Util;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value; // Import Value annotation
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

 // Import PostConstruct
import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Component
public class JwtUtil {

    // Inject the secret key from application.properties
    @Value("${jwt.secret}")
    private String jwtSecret;

    // Inject the expiration time from application.properties
    @Value("${jwt.expiration.ms}")
    private long jwtExpirationMs; // Changed to long for consistency

    // This will hold the actual SecretKey object, initialized once
    private Key signKey;

    // This method will be called after Spring injects 'jwtSecret' and 'jwtExpirationMs'
    @PostConstruct
    public void init() {
        // Decode the Base64 secret string into bytes and create the Key object
        // This ensures the key is initialized only once when the component is created
        byte[] keyBytes = Decoders.BASE64.decode(jwtSecret);
        this.signKey = Keys.hmacShaKeyFor(keyBytes);
    }

    public String generateToken(String userName) {
        Map<String, Object> claims = new HashMap<>();
        return createToken(claims, userName);
    }

    private String createToken(Map<String, Object> claims, String userName) {
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(userName)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + jwtExpirationMs)) // Use injected expiration
                .signWith(getSignKey(), SignatureAlgorithm.HS512) // Use the initialized signKey
                .compact();
    }

    // Now getSignKey simply returns the pre-initialized signKey
    private Key getSignKey() {
        // We initialize signKey in @PostConstruct, so it's ready here.
        // If for some reason it wasn't initialized (e.g., in tests without Spring context),
        // you might want to add a check, but in a Spring component, @PostConstruct handles it.
        if (this.signKey == null) {
            // This case should ideally not happen if Spring manages the component lifecycle correctly.
            // However, a fallback or an error could be useful in robust applications.
            throw new IllegalStateException("JWT signing key not initialized. Check @PostConstruct and 'jwt.secret' property.");
        }
        return this.signKey;
    }

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSignKey()) // Use the initialized signKey
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    private Boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    public Boolean validateToken(String token, UserDetails userDetails) {
        final String username = extractUsername(token);
        return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }
}