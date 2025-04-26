// src/api/auth.js
import api from './index';

// Changed from 'login' to 'loginUser' to match authSlice import
export const loginUser = (credentials) => api.post('/login', credentials);

// Changed from 'register' to 'registerUser'
export const registerUser = (userData) => api.post('/signup', userData);

// Changed from 'getCurrentUser' to match exactly
export const getCurrentUser = () => api.get('/me');

// Keep this export for any other components that might use it
export default {
  loginUser,
  registerUser,
  getCurrentUser
};