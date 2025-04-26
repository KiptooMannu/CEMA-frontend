// src/api/programs.js
import api from './index';

export const getPrograms = (search = '') => api.get('/api/programs', { params: { search } });
export const createProgram = (data) => api.post('/api/programs', data);
export const updateProgram = (id, data) => api.put(`/api/programs/${id}`, data);
export const deleteProgram = (id) => api.delete(`/api/programs/${id}`);