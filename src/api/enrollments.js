// src/api/enrollments.js
import api from './index';

export const getEnrollments = (clientId) => api.get(`/api/enrollments/client/${clientId}`);
export const createEnrollment = (data) => api.post('/api/enrollments', data);
export const updateEnrollment = (id, data) => api.put(`/api/enrollments/${id}`, data);