package JWT.LMS.Entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Employee implements UserDetails {
    @Id
    private String employeeId;
    private String name;
    private String password;
    private String role; // e.g., "EMPLOYEE", "HR"
    private double leaveBalance; // <--- CHANGED FROM int TO double

    // UserDetails implementations
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + role));
    }

    @Override
    public String getUsername() {
        return employeeId; // Use employeeId as the username for authentication
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }

    // You might also need to update getters/setters if you're not using Lombok's @Data
    // If you are using Lombok @Data, it will regenerate these for double type automatically.
    // public double getLeaveBalance() { return leaveBalance; }
    // public void setLeaveBalance(double leaveBalance) { this.leaveBalance = leaveBalance; }
}