import { api } from './client';

export const getDashboard = () => api.get('/dashboard').then(({ data }) => data);
