package JWT.LMS.Controllers;

import JWT.LMS.Dto.LoginResponse;
import JWT.LMS.Entities.AuthRequest; // Create this DTO
import JWT.LMS.Entities.Employee;
import JWT.LMS.Repositories.EmployeeRepository;
import JWT.LMS.Util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://192.168.1.15:3002") // This is correctly set for your frontend origin
public class AuthController {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private PasswordEncoder passwordEncoder; // Injected BCryptPasswordEncoder

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public ResponseEntity<?> registerEmployee(@RequestBody Employee employee) {
        if (employeeRepository.existsById(employee.getEmployeeId())) {
            return ResponseEntity.badRequest().body("Employee with this ID already exists.");
        }
        // Password encoding is already applied here
        employee.setPassword(passwordEncoder.encode(employee.getPassword()));
        employee.setRole(employee.getRole() != null ? employee.getRole().toUpperCase() : "EMPLOYEE"); // Default role
        employee.setLeaveBalance(employee.getLeaveBalance() > 0 ? employee.getLeaveBalance() : 15); // Default leave balance
        employeeRepository.save(employee);
        return ResponseEntity.ok("Employee registered successfully!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateAndGetToken(@RequestBody AuthRequest authRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmployeeId(), authRequest.getPassword())
            );
            if (authentication.isAuthenticated()) {
                UserDetails userDetails = (UserDetails) authentication.getPrincipal();
                String token = jwtUtil.generateToken(userDetails.getUsername());
                // Fetch the actual Employee object to return
                Employee loggedInEmployee = employeeRepository.findById(userDetails.getUsername())
                        .orElseThrow(() -> new UsernameNotFoundException("Employee not found after authentication"));

                // Create a DTO or a Map to send back the token and employee info (without password)
                return ResponseEntity.ok(new LoginResponse(token, loggedInEmployee.getEmployeeId(), loggedInEmployee.getName(), loggedInEmployee.getRole()));
            } else {
                // Return 401 for invalid credentials
                return ResponseEntity.status(401).body("Invalid credentials");
            }
        } catch (UsernameNotFoundException e) {
            // Return 401 for user not found
            return ResponseEntity.status(401).body("Invalid Employee ID or Password");
        } catch (Exception e) {
            // Catch any other authentication exceptions and return 401
            return ResponseEntity.status(401).body("Authentication failed: " + e.getMessage());
        }
    }
}