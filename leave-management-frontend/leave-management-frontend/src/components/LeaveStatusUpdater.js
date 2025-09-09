import React, { useState } from 'react';
import { updateLeaveStatus } from '../api/leaveApi';
import { useAuth } from '../context/AuthContext';

const LeaveStatusUpdater = () => {
    const [requestId, setRequestId] = useState('');
    const [status, setStatus] = useState('APPROVED'); // Default to APPROVED
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { hasRole } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);

        if (!hasRole('HR')) {
            setMessage('You are not authorized to update leave status.');
            setIsError(true);
            return;
        }

        try {
            const response = await updateLeaveStatus(requestId, status);
            setMessage(`Leave request ${response.data.id} status updated to ${response.data.status}`);
            setIsError(false);
            // Clear form
            setRequestId('');
            setStatus('APPROVED');
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to update leave status.');
            setIsError(true);
        }
    };

    return (
        <div className="form-container">
            <h3>Update Leave Request Status</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="requestId">Leave Request ID:</label>
                    <input
                        type="number"
                        id="requestId"
                        value={requestId}
                        onChange={(e) => setRequestId(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="status">New Status:</label>
                    <select
                        id="status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        required
                    >
                        <option value="APPROVED">APPROVED</option>
                        <option value="REJECTED">REJECTED</option>
                        <option value="PENDING">PENDING</option> {/* Can add PENDING if needed */}
                    </select>
                </div>
                <div className="form-buttons">
                    <button type="submit" className="btn btn-primary">Update Status</button>
                </div>
            </form>
            {message && <p className={isError ? 'message-error' : 'message-success'}>{message}</p>}
        </div>
    );
};

export default LeaveStatusUpdater;