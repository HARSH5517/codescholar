import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', timeout: 15000 });
api.interceptors.request.use((config) => { const token = localStorage.getItem('codescholar_token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
api.interceptors.response.use((response) => response, (error) => { if (error.response?.status === 401 && localStorage.getItem('codescholar_token')) { localStorage.removeItem('codescholar_token'); localStorage.removeItem('codescholar_user'); window.dispatchEvent(new Event('auth:expired')); } return Promise.reject(error); });
export const errorMessage = (error) => error.response?.data?.errors?.[0]?.message || error.response?.data?.message || (error.code === 'ECONNABORTED' ? 'The server took too long to respond' : 'Unable to connect to the server'); export default api;
