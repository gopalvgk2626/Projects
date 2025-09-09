package JWT.LMS.Controllers;

import JWT.LMS.Entities.Employee;
import JWT.LMS.Repositories.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder; // New import for PasswordEncoder


import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://192.168.1.15:3002") // Updated for your frontend origin
public class EmployeeController {


    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired // Inject PasswordEncoder
    private PasswordEncoder passwordEncoder;


    @PostMapping
    @PreAuthorize("hasRole('HR')") // Only HR can create employees
    public Employee createEmployee(@RequestBody Employee employee) {
        // Check if employeeId already exists to prevent duplicate
        if (employeeRepository.existsById(employee.getEmployeeId())) {
            throw new IllegalArgumentException("Employee with this ID already exists.");
        }

        // --- NEW CHANGE: ENCODE PASSWORD FOR HR CREATION ---
        employee.setPassword(passwordEncoder.encode(employee.getPassword()));
        // Optional: Default role and leave balance if not provided, similar to AuthController
        employee.setRole(employee.getRole() != null ? employee.getRole().toUpperCase() : "EMPLOYEE");
        employee.setLeaveBalance(employee.getLeaveBalance() > 0 ? employee.getLeaveBalance() : 15);
        // --- END NEW CHANGE ---

        return employeeRepository.save(employee);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('HR', 'EMPLOYEE')") // Both HR and Employee can view employees
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('HR', 'EMPLOYEE')")
    public Optional<Employee> getEmployeeById(@PathVariable String id) {
        return employeeRepository.findById(id);
    }
}