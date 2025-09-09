package JWT.LMS.Controllers;

import JWT.LMS.Entities.LeaveRequest;
import JWT.LMS.Service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;


import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://192.168.15.9:3002") // Updated for your frontend origin
public class LeaveRequestController {

    @Autowired
    private LeaveService leaveService;


    @PostMapping("/apply")
    @PreAuthorize("hasRole('EMPLOYEE')") // Only employees can apply for leave
    public ResponseEntity<?> applyForLeave(@RequestBody LeaveRequest request){
        try{
            LeaveRequest saved = leaveService.applyLeave(request);
            return  ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/employee/{empId}")
    @PreAuthorize("hasAnyRole('HR', 'EMPLOYEE')") // Both HR and Employee can view employee leaves
    public List<LeaveRequest> getEmployeeLeaves(@PathVariable String empId){
        return leaveService.getRequestByEmplyee(empId);
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('HR')") // Only HR can view all leave requests
    public List<LeaveRequest> getAllLeaveRequests(){
        return leaveService.getAllRequest();
    }

    @PutMapping("/status/{id}")
    @PreAuthorize("hasRole('HR')") // Only HR can update leave status
    public LeaveRequest updateLeaveStatus(@PathVariable Long id, @RequestParam String status) {
        // This method will now throw an IllegalArgumentException if the leave is already APPROVED or REJECTED
        return leaveService.updateLeaveStatus(id, status.toUpperCase());
    }
}