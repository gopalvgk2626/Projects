package JWT.LMS.Service;

import JWT.LMS.Entities.Employee;
import JWT.LMS.Entities.LeaveRequest;
import JWT.LMS.Repositories.EmployeeRepository;
import JWT.LMS.Repositories.LeaveRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;


@Service
public class LeaveService {

    private static final Logger logger = LoggerFactory.getLogger(LeaveService.class);

    @Autowired
    private LeaveRequestRepository leaveRepo;

    @Autowired
    private EmployeeRepository empRepo;


    public LeaveRequest applyLeave(LeaveRequest request) {
        // Find the employee. Use a more specific exception message.
        Employee emp = empRepo.findById(request.getEmployeeId())
                .orElseThrow(() -> new IllegalArgumentException("Employee with ID " + request.getEmployeeId() + " not found."));

        long daysRequested = ChronoUnit.DAYS.between(request.getFromDate(), request.getToDate()) + 1;

        // No balance check here, allowing negative balances as per requirement
        request.setStatus("PENDING"); // New requests are always PENDING initially
        return leaveRepo.save(request);
    }

    public LeaveRequest updateLeaveStatus(Long id, String status) {
        LeaveRequest request = leaveRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Leave request with ID " + id + " not found."));

        // --- NEW CHANGE START ---
        // Check if the leave request has already been approved or rejected
        if ("APPROVED".equals(request.getStatus()) || "REJECTED".equals(request.getStatus())) {
            throw new IllegalArgumentException("Leave request has already been " + request.getStatus().toLowerCase() + " and cannot be modified.");
        }
        // --- NEW CHANGE END ---

        // Only update balance if status changes to APPROVED and it was not already approved
        // This prevents multiple deductions if status is changed back and forth.
        // This check also implicitly handles cases where status is PENDING to APPROVED.
        if (status.equals("APPROVED")) { // Check for APPROVED only
            Employee emp = empRepo.findById(request.getEmployeeId())
                    .orElseThrow(() -> new IllegalArgumentException("Employee with ID " + request.getEmployeeId() + " not found for leave update."));

            long days = ChronoUnit.DAYS.between(request.getFromDate(), request.getToDate()) + 1;

            // Deduct from leave balance. `leaveBalance` is a double.
            emp.setLeaveBalance(emp.getLeaveBalance() - days);
            empRepo.save(emp); // Save the updated employee balance
        }
        // Always update the request status
        request.setStatus(status);
        return leaveRepo.save(request); // Save the updated leave request status
    }

    // Scheduled method to add leave balance monthly
    // This runs at midnight on the 1st day of every month
    @Scheduled(cron = "0 0 0 1 * ?")
    public void addMonthlyLeaveBalance() {
        logger.info("Starting monthly leave balance update for all employees...");
        List<Employee> employees = empRepo.findAll();
        for (Employee emp : employees) {
            double currentBalance = emp.getLeaveBalance();
            double newBalance = currentBalance + 1.5; // Add 1.5 days
            emp.setLeaveBalance(newBalance); // Directly set the double value
            empRepo.save(emp);
            logger.debug("Updated leave balance for Employee ID: {} from {} to {}", emp.getEmployeeId(), currentBalance, newBalance);
        }
        logger.info("Monthly leave balance update completed.");
    }

    public List<LeaveRequest> getAllRequest() {
        return leaveRepo.findAll();
    }

    public List<LeaveRequest> getRequestByEmplyee(String empId) {
        return leaveRepo.findByEmployeeId(empId);
    }
}