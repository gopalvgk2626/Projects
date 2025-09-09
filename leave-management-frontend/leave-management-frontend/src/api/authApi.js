import axios from 'axios';

const API_URL = 'http://192.168.1.15:8080/api/auth';

export const register = (employeeData) => {
    return axios.post(`${API_URL}/register`, employeeData);
};

export const login = (credentials) => {
    return axios.post(`${API_URL}/login`, credentials);
};