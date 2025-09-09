import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentUser, setCurrentUser] = useState(null); // { employeeId, name, role }
    const [jwtToken, setJwtToken] = useState(null);

    useEffect(() => {
        // On component mount, check if user data exists in localStorage
        const storedUser = localStorage.getItem('currentUser');
        const storedToken = localStorage.getItem('jwtToken');

        if (storedUser && storedToken) {
            try {
                setCurrentUser(JSON.parse(storedUser));
                setJwtToken(storedToken);
                setIsAuthenticated(true);
            } catch (e) {
                console.error("Failed to parse stored user data:", e);
                // Clear invalid data
                localStorage.removeItem('currentUser');
                localStorage.removeItem('jwtToken');
            }
        }
    }, []);

    const login = (token, userDetails) => {
        setIsAuthenticated(true);
        setCurrentUser(userDetails);
        setJwtToken(token);
        localStorage.setItem('jwtToken', token);
        localStorage.setItem('currentUser', JSON.stringify(userDetails));
    };

    const logout = () => {
        setIsAuthenticated(false);
        setCurrentUser(null);
        setJwtToken(null);
        localStorage.removeItem('jwtToken');
        localStorage.removeItem('currentUser');
    };

    const hasRole = (role) => {
        return currentUser && currentUser.role === role.toUpperCase();
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, currentUser, jwtToken, login, logout, hasRole }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};