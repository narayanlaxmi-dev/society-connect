import axios from "axios";

const API_BASE = "http://localhost:8081/api"; // Backend API base URL

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (credentials) => {
    const res = await apiClient.post(`/auth/login`, credentials);
    return res.data;
  },
  register: async (userData) => {
    const res = await apiClient.post(`/auth/register`, userData);
    return res.data;
  },
  profile: async (token) => {
    const res = await apiClient.get(`/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  },
};

// Users API
export const usersAPI = {
  getAll: async () => (await apiClient.get(`/users`)).data,
  getById: async (id) => (await apiClient.get(`/users/${id}`)).data,
  create: async (user) => (await apiClient.post(`/users`, user)).data,
  update: async (id, user) => (await apiClient.put(`/users/${id}`, user)).data,
  delete: async (id) => (await apiClient.delete(`/users/${id}`)).data,
};

// Flats API
export const flatsAPI = {
  getAll: async () => (await apiClient.get(`/flats`)).data,
  getById: async (id) => (await apiClient.get(`/flats/${id}`)).data,
  create: async (flat) => (await apiClient.post(`/flats`, flat)).data,
  update: async (id, flat) => (await apiClient.put(`/flats/${id}`, flat)).data,
  delete: async (id) => (await apiClient.delete(`/flats/${id}`)).data,
};

// Complaints API
export const complaintsAPI = {
  getAll: async () => (await apiClient.get(`/complaints`)).data,
  getById: async (id) => (await apiClient.get(`/complaints/${id}`)).data,
  create: async (complaint) => (await apiClient.post(`/complaints`, complaint)).data,
  update: async (id, complaint) => (await apiClient.put(`/complaints/${id}`, complaint)).data,
  delete: async (id) => (await apiClient.delete(`/complaints/${id}`)).data,
};

// Notices API
export const noticesAPI = {
  getAll: async () => (await apiClient.get(`/notices`)).data,
  getById: async (id) => (await apiClient.get(`/notices/${id}`)).data,
  create: async (notice) => (await apiClient.post(`/notices`, notice)).data,
  update: async (id, notice) => (await apiClient.put(`/notices/${id}`, notice)).data,
  delete: async (id) => (await apiClient.delete(`/notices/${id}`)).data,
};

// Visitors API
export const visitorsAPI = {
  getAll: async () => (await apiClient.get(`/visitors`)).data,
  getById: async (id) => (await apiClient.get(`/visitors/${id}`)).data,
  create: async (visitor) => (await apiClient.post(`/visitors`, visitor)).data,
  update: async (id, visitor) => (await apiClient.put(`/visitors/${id}`, visitor)).data,
  delete: async (id) => (await apiClient.delete(`/visitors/${id}`)).data,
};

// Maintenance Bills API
export const maintenanceAPI = {
  getAll: async () => (await apiClient.get(`/maintenance-bills`)).data,
  getById: async (id) => (await apiClient.get(`/maintenance-bills/${id}`)).data,
  getByUser: async (userId) => (await apiClient.get(`/maintenance-bills/user/${userId}`)).data,
  getByFlat: async (flatId) => (await apiClient.get(`/maintenance-bills/flat/${flatId}`)).data,
  getByStatus: async (status) => (await apiClient.get(`/maintenance-bills/status/${status}`)).data,
  create: async (bill) => (await apiClient.post(`/maintenance-bills`, bill)).data,
  update: async (id, bill) => (await apiClient.put(`/maintenance-bills/${id}`, bill)).data,
  pay: async (id, paymentData) => (await apiClient.put(`/maintenance-bills/${id}/pay`, paymentData)).data,
  delete: async (id) => (await apiClient.delete(`/maintenance-bills/${id}`)).data,
};

// Documents API
export const documentsAPI = {
  getByUser: async (userId) => (await apiClient.get(`/documents/user/${userId}`)).data,
  upload: async (formData) => (await apiClient.post(`/documents/upload`, formData)).data,
  verify: async (id) => (await apiClient.put(`/documents/${id}/verify`)).data,
};

export default { authAPI, usersAPI, flatsAPI, complaintsAPI, noticesAPI, visitorsAPI, maintenanceAPI, documentsAPI };
