import apiClient from './client';

// Accept optional params (e.g. { service_id }) to filter permissions by service
export const getPermissions = (params) => apiClient.get('/permissions', { params });
export const getPermission = (id) => apiClient.get(`/permissions/${id}`);
export const createPermission = (payload) => apiClient.post('/permissions', payload);
export const updatePermission = (id, payload) => apiClient.put(`/permissions/${id}`, payload);
export const deletePermission = (id) => apiClient.delete(`/permissions/${id}`);
