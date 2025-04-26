// src/api/clients.js
import api from './index';

export const getClients = (search = '') => api.get(`/api/clients/search?query=${search}`);
export const getClient = (id) => api.get(`/api/clients/${id}`);
export const createClient = (data) => api.post('/api/clients', data);
export const updateClient = (id, data) => api.put(`/api/clients/${id}`, data);
export const getClientProfile = (id) => api.get(`/api/clients/${id}/profile`);