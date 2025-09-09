package JWT.LMS.Entities;



import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Using Lombok for boilerplate code - make sure you have Lombok installed
// If not, manually add getters/setters/constructors
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuthRequest {
    private String employeeId;
    private String password;
}
