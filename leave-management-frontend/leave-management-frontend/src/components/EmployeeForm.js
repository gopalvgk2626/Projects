import React, { useState } from 'react';
import { createEmployee } from '../api/leaveApi'; // Using leaveApi axios instance
import { useAuth } from '../context/AuthContext'; // To get current user details

const EmployeeForm = () => {
    const [employeeId, setEmployeeId] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('EMPLOYEE');
    const [leaveBalance, setLeaveBalance] = useState(15);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { hasRole } = useAuth(); // Check if current user is HR

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);

        if (!hasRole('HR')) {
            setMessage('You are not authorized to create employees.');
            setIsError(true);
            return;
        }

        try {
            const newEmployee = { employeeId, name, password, role, leaveBalance };
            const response = await createEmployee(newEmployee);
            setMessage(`Employee created successfully: ${response.data.name}`);
            setIsError(false);
            // Clear form
            setEmployeeId('');
            setName('');
            setPassword('');
            setRole('EMPLOYEE');
            setLeaveBalance(15);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to create employee.');
            setIsError(true);
        }
    };

    return (
        <div className="form-container">
            <h3>Create New Employee</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="empId">Employee ID:</label>
                    <input type="text" id="empId" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="empName">Name:</label>
                    <input type="text" id="empName" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="empPassword">Password:</label>
                    <input type="password" id="empPassword" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="empRole">Role:</label>
                    <select id="empRole" value={role} onChange={(e) => setRole(e.target.value)} required>
                        <option value="EMPLOYEE">EMPLOYEE</option>
                        <option value="HR">ADMIN</option>
                        
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="empLeaveBalance">Leave Balance:</label>
                    <input type="number" id="empLeaveBalance" value={leaveBalance} onChange={(e) => setLeaveBalance(parseInt(e.target.value))} required min="0" />
                </div>
                <div className="form-buttons">
                    <button type="submit" className="btn btn-primary">Create Employee</button>
                </div>
            </form>
            {message && <p className={isError ? 'message-error' : 'message-success'}>{message}</p>}
        </div>
    );
};

export default EmployeeForm;