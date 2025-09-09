import React, { useEffect, useState } from "react";
import { getEmployeeLeaves, getAllLeaveRequests } from "../api/leaveApi";
import { useAuth } from "../context/AuthContext";
import { useParams } from "react-router-dom"; // For dynamic employeeId from URL

const LeaveList = ({ showAll = false }) => {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const { isAuthenticated, currentUser, hasRole } = useAuth();
  const { empId: paramEmpId } = useParams(); // Get employeeId from URL if present

  const employeeIdToFetch = showAll
    ? null
    : paramEmpId || currentUser?.employeeId;

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeaveRequests();
    }
  }, [
    isAuthenticated,
    showAll,
    employeeIdToFetch,
    currentUser?.employeeId,
    paramEmpId,
  ]); // Re-fetch when dependencies change

  const fetchLeaveRequests = async () => {
    setMessage("");
    setIsError(false);
    try {
      let response;
      if (showAll && hasRole("HR")) {
        response = await getAllLeaveRequests();
      } else if (employeeIdToFetch) {
        response = await getEmployeeLeaves(employeeIdToFetch);
      } else {
        setMessage("Not authorized to view leave requests.");
        setIsError(true);
        return;
      }
      setLeaveRequests(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to fetch leave requests."
      );
      setIsError(true);
    }
  };

  const title = showAll
    ? "All Leave Requests"
    : `Leave Requests for ${employeeIdToFetch}`;

  return (
    <div className="list-container">
      <h3>{title}</h3>
      {message && (
        <p className={isError ? "message-error" : "message-success"}>
          {message}
        </p>
      )}
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee ID</th>
            <th>Reason</th>
            <th>From Date</th>
            <th>To Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaveRequests.map((request) => (
            <tr key={request.id}>
              <td>{request.id}</td>
              <td>{request.employeeId}</td>
              <td>{request.reason}</td>
              <td>{request.fromDate}</td>
              <td>{request.toDate}</td>
              <td>{request.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveList;
