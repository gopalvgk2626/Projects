import axios from 'axios';

const API_BASE_URL = 'http://192.168.1.15:8080/api';

// Helper function to get the JWT token from localStorage
const getAuthToken = () => {
    return localStorage.getItem('jwtToken');
};

// Create an Axios instance to attach the token automatically
const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to add the JWT token to every outgoing request
axiosInstance.interceptors.request.use(
    (config) => {
        const token = getAuthToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// --- Employee Endpoints ---
export const getAllEmployees = () => {
    return axiosInstance.get('/employees');
};

export const getEmployeeById = (id) => {
    return axiosInstance.get(`/employees/${id}`);
};

export const createEmployee = (employeeData) => {
    // Note: Registration of employee is now handled by authApi.register
    // This is for HR creating an employee directly, potentially
    return axiosInstance.post('/employees', employeeData);
};


// --- Leave Request Endpoints ---
export const applyForLeave = (leaveRequestData) => {
    return axiosInstance.post('/leaves/apply', leaveRequestData);
};

export const getEmployeeLeaves = (empId) => {
    return axiosInstance.get(`/leaves/employee/${empId}`);
};

export const getAllLeaveRequests = () => {
    return axiosInstance.get('/leaves/all');
};

export const updateLeaveStatus = (id, status) => {
    return axiosInstance.put(`/leaves/status/${id}`, null, {
        params: { status: status }
    });
};