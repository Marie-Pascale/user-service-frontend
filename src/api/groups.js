import apiClient from './client';

export const getGroups = () => apiClient.get('/groups');
export const getGroup = (id) => apiClient.get(`/groups/${id}`);
export const createGroup = (payload) => apiClient.post('/groups', payload);
export const updateGroup = (id, payload) => apiClient.put(`/groups/${id}`, payload);
export const deleteGroup = (id) => apiClient.delete(`/groups/${id}`);
