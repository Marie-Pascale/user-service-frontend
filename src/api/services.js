import apiClient from './client';

export const getServices = () => apiClient.get('/services');
export const getService = (id) => apiClient.get(`/services/${id}`);
