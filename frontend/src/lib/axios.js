import axios from 'axios';


const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'https://chatty-backend-12q9.onrender.com';

console.log('🔗 Backend URL:', BASE_URL);

export const axiosInstance = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
});