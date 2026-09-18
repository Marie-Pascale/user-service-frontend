import apiClient from './client';

export const getUsers = () => apiClient.get('/users');
export const getUser = (id) => apiClient.get(`/users/${id}`);
export const createUser = (payload) => apiClient.post('/users', payload);
export const updateUser = (id, payload) => apiClient.put(`/users/${id}`, payload);
export const deleteUser = (id) => apiClient.delete(`/users/${id}`);
