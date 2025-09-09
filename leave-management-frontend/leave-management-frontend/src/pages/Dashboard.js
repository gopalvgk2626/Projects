import React from 'react';
import './Dashboard.css';
import { useAuth } from '../context/AuthContext';
import EmployeeList from '../components/EmployeeList';
import LeaveList from '../components/LeaveList';
import LeaveApplyForm from '../components/LeaveApplyForm';
import LeaveStatusUpdater from '../components/LeaveStatusUpdater';
import EmployeeForm from '../components/EmployeeForm'; // Assuming HR can create employees


const Dashboard = () => {
    const { currentUser, hasRole } = useAuth();

    if (!currentUser) {
        return <div className="dashboard-container">Loading user data...</div>;
    }

    return (
        <div className="dashboard-container">
            <h1>Welcome to Your Dashboard, {currentUser.name}!</h1>
            <p>Your Employee ID: {currentUser.employeeId}</p>
            <p>Your Role: {currentUser.role}</p>

            {hasRole('HR') && (
                <div className="hr-section">
                    <h2>HR Management Tools</h2>
                    <h3>All Employees</h3>
                    <EmployeeList />
                    
                    <EmployeeForm /> {/* HR can create employees directly */}
                    
                    <LeaveList showAll={true} /> {/* Pass prop to show all */}
                    
                    <LeaveStatusUpdater />
                </div>
            )}

            {hasRole('EMPLOYEE') && (
                <div className="employee-section">
                    <h2>Your Leave Activities</h2>
                    <h3>Apply for New Leave</h3>
                    <LeaveApplyForm employeeId={currentUser.employeeId} />
                    <h3>Your Leave Requests</h3>
                    <LeaveList employeeId={currentUser.employeeId} showAll={false} /> {/* Show only current user's leaves */}
                </div>
            )}
        </div>
    );
};

export default Dashboard;