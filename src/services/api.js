import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export const registerUser = (data) => axios.post(`${API}/register`, data);

export const createOrder = (amount) =>
  axios.post(`${API}/create-order?amount=${amount}`);

export const verifyPayment = (data) => axios.post(`${API}/verify`, data);

// Admin APIs
export const getAllRegistrations = () => axios.get(`${API}/registrations`);

export const getAllPayments = () => axios.get(`${API}/payments`);

export const getDashboardStats = () => axios.get(`${API}/admin/stats`);