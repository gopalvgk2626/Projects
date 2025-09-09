import React, { useEffect, useState } from 'react';
import { getAllEmployees } from '../api/leaveApi';
import { useAuth } from '../context/AuthContext';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState('');
    const { isAuthenticated, hasRole } = useAuth(); // Check roles for display

    useEffect(() => {
        if (isAuthenticated) {
            fetchEmployees();
        }
    }, [isAuthenticated]);

    const fetchEmployees = async () => {
        setMessage('');
        setIsError(false);
        try {
            const response = await getAllEmployees();
            setEmployees(response.data);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to fetch employees.');
            setIsError(true);
        }
    };

    return (
        <div className="list-container">
            <h3>Employee List</h3>
            {message && <p className={isError ? 'message-error' : 'message-success'}>{message}</p>}
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Employee ID</th>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Leave Balance</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.employeeId}>
                            <td>{employee.employeeId}</td>
                            <td>{employee.name}</td>
                            <td>{employee.role}</td>
                            <td>{employee.leaveBalance}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeList;