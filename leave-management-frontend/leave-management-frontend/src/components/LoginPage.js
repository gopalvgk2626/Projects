import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register, login } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import '../LoginPage.css'; // Create this CSS file

const LoginPage = () => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [employeeId, setEmployeeId] = useState('');
    const [name, setName] = useState(''); // Only for registration
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('EMPLOYEE'); // Default role, for registration
    const [leaveBalance, setLeaveBalance] = useState(15); // Default, for registration
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();
    const { login: authLogin } = useAuth(); // Renamed to avoid conflict

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);

        if (isRegistering) {
            try {
                const response = await register({ employeeId, name, password, role, leaveBalance });
                setMessage(response.data);
                setIsError(false);
                // Optionally switch to login mode after successful registration
                setIsRegistering(false);
            } catch (error) {
                setMessage(error.response?.data || 'Registration failed!');
                setIsError(true);
            }
        } else {
            // Login
            try {
                const response = await login({ employeeId, password });
                const { jwtToken, employeeId: loggedInId, name: loggedInName, role: loggedInRole } = response.data;

                // Store token and user info in AuthContext and localStorage
                authLogin(jwtToken, { employeeId: loggedInId, name: loggedInName, role: loggedInRole });

                setMessage('Login successful!');
                setIsError(false);
                navigate('/'); // Redirect to dashboard or home page
            } catch (error) {
                setMessage(error.response?.data || 'Login failed! Invalid credentials.');
                setIsError(true);
            }
        }
    };

    return (
        <div className="login-page-container">
            <div className="login-form-card">
                <h2>{isRegistering ? 'Register' : 'Login'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="employeeId">Employee ID:</label>
                        <input
                            type="text"
                            id="employeeId"
                            value={employeeId}
                            onChange={(e) => setEmployeeId(e.target.value)}
                            required
                        />
                    </div>
                    {isRegistering && (
                        <div className="form-group">
                            <label htmlFor="name">Name:</label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required={isRegistering}
                            />
                        </div>
                    )}
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {isRegistering && (
                        <>
                            <div className="form-group">
                                <label htmlFor="role">Role:</label>
                                <select
                                    id="role"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    required={isRegistering}
                                >
                                    <option value="EMPLOYEE">Employee</option>
                                    <option value="HR">HR</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="leaveBalance">Initial Leave Balance:</label>
                                <input
                                    type="number"
                                    id="leaveBalance"
                                    value={leaveBalance}
                                    onChange={(e) => setLeaveBalance(parseInt(e.target.value))}
                                    required={isRegistering}
                                    min="0"
                                />
                            </div>
                        </>
                    )}
                    <button type="submit" className="submit-button">
                        {isRegistering ? 'Register' : 'Login'}
                    </button>
                </form>

                {message && (
                    <p className={`message ${isError ? 'error-message' : 'success-message'}`}>
                        {message}
                    </p>
                )}

                
            </div>
        </div>
    );
};

export default LoginPage;