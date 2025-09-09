import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css'; // Create this CSS file

const Navbar = () => {
    const { isAuthenticated, currentUser, logout, hasRole } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">Leave Management</Link>
            </div>
            <ul className="navbar-nav">
                {isAuthenticated ? (
                    <>
                        {hasRole('HR') && (
                            <>
                                <li><Link to="/employees">Employees</Link></li>
                                <li><Link to="/leaves/all">All Leaves</Link></li>
                                {/* Add other HR specific links */}
                            </>
                        )}
                        {hasRole('EMPLOYEE') && (
                            <>
                                <li><Link to={`/leaves/employee/${currentUser.employeeId}`}>My Leaves</Link></li>
                                <li><Link to="/apply-leave">Apply Leave</Link></li>
                                {/* Add other Employee specific links */}
                            </>
                        )}
                        <li className="nav-item-right">
                            <span>Welcome, {currentUser?.name || currentUser?.employeeId}!</span>
                            <button onClick={handleLogout} className="logout-button">Logout</button>
                        </li>
                    </>
                ) : (
                    <li><Link to="/login">Login</Link></li>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;