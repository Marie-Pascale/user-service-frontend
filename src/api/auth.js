import apiClient from './client';

export const login = (payload) => apiClient.post('/auth/login', payload);
export const logout = () => apiClient.post('/auth/logout');
export const getMe = () => apiClient.get('/me');
export const createUser = (payload) => apiClient.post('/users', payload);
export const getUsers = () => apiClient.get('/users');
