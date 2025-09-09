import React, { useState } from 'react';
import { applyForLeave } from '../api/leaveApi';
import { useAuth } from '../context/AuthContext';

const LeaveApplyForm = ({ employeeId: propEmployeeId }) => {
    const { currentUser, hasRole } = useAuth();
    const [reason, setReason] = useState('');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    // Use propEmployeeId if provided, otherwise default to current user's ID
    const currentEmployeeId = propEmployeeId || currentUser?.employeeId;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);

        if (!hasRole('EMPLOYEE')) {
            setMessage('Only employees can apply for leave.');
            setIsError(true);
            return;
        }
        if (!currentEmployeeId) {
            setMessage('Employee ID is required to apply for leave.');
            setIsError(true);
            return;
        }

        try {
            const leaveRequest = {
                employeeId: currentEmployeeId,
                reason,
                fromDate,
                toDate,
            };
            const response = await applyForLeave(leaveRequest);
            setMessage(`Leave request submitted successfully! Status: ${response.data.status}`);
            setIsError(false);
            // Clear form
            setReason('');
            setFromDate('');
            setToDate('');
        } catch (error) {
            setMessage(error.response?.data || 'Failed to apply for leave.');
            setIsError(true);
        }
    };

    return (
        <div className="form-container">
            <h3>Apply for Leave</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Employee ID:</label>
                    <input type="text" value={currentEmployeeId} readOnly disabled />
                </div>
                <div className="form-group">
                    <label htmlFor="reason">Reason:</label>
                    <textarea id="reason" value={reason} onChange={(e) => setReason(e.target.value)} required rows="3"></textarea>
                </div>
                <div className="form-group">
                    <label htmlFor="fromDate">From Date:</label>
                    <input type="date" id="fromDate" value={fromDate} onChange={(e) => setFromDate(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="toDate">To Date:</label>
                    <input type="date" id="toDate" value={toDate} onChange={(e) => setToDate(e.target.value)} required />
                </div>
                <div className="form-buttons">
                    <button type="submit" className="btn btn-primary">Apply Leave</button>
                </div>
            </form>
            {message && <p className={isError ? 'message-error' : 'message-success'}>{message}</p>}
        </div>
    );
};

export default LeaveApplyForm;