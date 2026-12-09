import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/interview';

// 1. Generate Interview Report
export const generateInterviewReport = async (formData) => {
    const response = await axios.post(
        `${API_BASE_URL}/`,
        formData,
        {
            withCredentials: true
        }
    );
    return response.data;
};

// 2. Get User Report History
export const getReportHistory = async () => {
    const response = await axios.get(
        `${API_BASE_URL}/history`,
        {
            withCredentials: true
        }
    );
    return response.data;
};
//3. Logout User
export const logoutUser = async () => {
    const response = await axios.get(
        'http://localhost:3000/api/auth/logout', 
        {}, 
        { withCredentials: true }
    );
    return response.data;
};