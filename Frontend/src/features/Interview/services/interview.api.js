import axios from 'axios';
const API_BASE_URL = (
    import.meta.env.VITE_API_URL || ''
).replace(/\/+$/, '');

const INTERVIEW_API_URL = `${API_BASE_URL}/api/interview`;
const AUTH_API_URL = `${API_BASE_URL}/api/auth`;

// 1. Generate Interview Report
export const generateInterviewReport = async (formData) => {
    const response = await axios.post(
        `${INTERVIEW_API_URL}/`,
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
        `${INTERVIEW_API_URL}/history`,
        {
            withCredentials: true
        }
    );
    return response.data;
};

// 3. Logout User
export const logoutUser = async () => {
    const response = await axios.get(
        `${AUTH_API_URL}/logout`,
        {
            withCredentials: true
        }
    );
    return response.data;
};
