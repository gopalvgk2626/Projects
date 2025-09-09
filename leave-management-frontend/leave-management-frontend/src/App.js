import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import LoginPage from './components/LoginPage';
import Dashboard from './pages/Dashboard';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import LeaveApplyForm from './components/LeaveApplyForm';
import LeaveList from './components/LeaveList';
import LeaveStatusUpdater from './components/LeaveStatusUpdater';
import NotFound from './pages/NotFound'; // Import NotFound

// ProtectedRoute component
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, currentUser, hasRole } = useAuth();

    if (!isAuthenticated) {
        // Not authenticated, redirect to login
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && currentUser) {
        // Check if user has any of the allowed roles
        const userHasRequiredRole = allowedRoles.some(role => hasRole(role));
        if (!userHasRequiredRole) {
            // Authenticated but no required role, redirect to dashboard or unauthorized page
            return <Navigate to="/" replace />; // Or a specific /unauthorized page
        }
    }

    return children;
};

const App = () => {
    return (
        <Router>
            <Navbar />
            <div className="container"> {/* You can add a main container div in styles.css */}
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<LoginPage />} />

                    {/* Authenticated Routes (Dashboard) */}
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* HR Specific Routes */}
                    <Route
                        path="/employees"
                        element={
                            <ProtectedRoute allowedRoles={['HR']}>
                                <EmployeeList />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/create-employee"
                        element={
                            <ProtectedRoute allowedRoles={['HR']}>
                                <EmployeeForm />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/leaves/all"
                        element={
                            <ProtectedRoute allowedRoles={['HR']}>
                                <LeaveList showAll={true} />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/update-leave-status"
                        element={
                            <ProtectedRoute allowedRoles={['HR']}>
                                <LeaveStatusUpdater />
                            </ProtectedRoute>
                        }
                    />

                    {/* Employee Specific Routes */}
                    <Route
                        path="/apply-leave"
                        element={
                            <ProtectedRoute allowedRoles={['EMPLOYEE']}>
                                <LeaveApplyForm />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/leaves/employee/:empId"
                        element={
                            <ProtectedRoute allowedRoles={['EMPLOYEE', 'HR']}>
                                <LeaveList />
                            </ProtectedRoute>
                        }
                    />

                    {/* Catch all other routes */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;