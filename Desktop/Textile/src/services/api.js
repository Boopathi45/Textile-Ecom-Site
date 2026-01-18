import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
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

// Handle response errors
api.interceptors.response.use(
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

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login/', credentials),
  register: (userData) => api.post('/auth/register/', userData),
  logout: () => api.post('/auth/logout/'),
  getCurrentUser: () => api.get('/auth/user/'),
};

// Product APIs
export const productAPI = {
  getAll: (params) => api.get('/products/', { params }),
  getById: (id) => api.get(`/products/${id}/`),
  getFeatured: () => api.get('/products/?featured=true'),
  getNewArrivals: () => api.get('/products/?new_arrivals=true'),
  getByCategory: (category) => api.get(`/products/?category=${category}`),
  search: (query) => api.get(`/products/?search=${query}`),
};

// Category APIs
export const categoryAPI = {
  getAll: () => api.get('/categories/'),
  getById: (id) => api.get(`/categories/${id}/`),
};

// Blog/Post APIs
export const postAPI = {
  getAll: (params) => api.get('/posts/', { params }),
  getById: (id) => api.get(`/posts/${id}/`),
  getLatest: (limit = 5) => api.get(`/posts/?limit=${limit}`),
};

// Cart APIs
export const cartAPI = {
  get: () => api.get('/cart/'),
  addItem: (productId, data) => api.post(`/cart/add/${productId}/`, data),
  updateItem: (itemId, data) => api.put(`/cart/items/${itemId}/`, data),
  removeItem: (itemId) => api.delete(`/cart/items/${itemId}/`),
  clear: () => api.delete('/cart/clear/'),
};

// Wishlist APIs
export const wishlistAPI = {
  get: () => api.get('/wishlist/'),
  add: (productId) => api.post(`/wishlist/add/${productId}/`),
  remove: (productId) => api.delete(`/wishlist/remove/${productId}/`),
};

// Reseller APIs
export const resellerAPI = {
  apply: (data) => api.post('/reseller/apply/', data),
};

// Admin APIs
export const adminAPI = {
  // Products
  createProduct: (data) => api.post('/admin/products/', data),
  updateProduct: (id, data) => api.put(`/admin/products/${id}/`, data),
  deleteProduct: (id) => api.delete(`/admin/products/${id}/`),
  
  // Posts
  createPost: (data) => api.post('/admin/posts/', data),
  updatePost: (id, data) => api.put(`/admin/posts/${id}/`, data),
  deletePost: (id) => api.delete(`/admin/posts/${id}/`),
  
  // Categories
  createCategory: (data) => api.post('/admin/categories/', data),
  updateCategory: (id, data) => api.put(`/admin/categories/${id}/`, data),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}/`),
  
  // Dashboard Stats
  getStats: () => api.get('/admin/stats/'),
};

export default api;

