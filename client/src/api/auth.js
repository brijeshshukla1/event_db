import { api } from './client';

export async function getMe() {
  try {
    const { data } = await api.get('/auth/me');
    return data.organization;
  } catch (error) {
    // 401 here just means "not logged in", not a failure.
    if (error.response?.status === 401) return null;
    throw error;
  }
}

export const login = (credentials) =>
  api.post('/auth/login', credentials).then(({ data }) => data.organization);

export const signup = (formData) =>
  api.post('/auth/signup', formData).then(({ data }) => data.organization);

export const logout = () => api.post('/auth/logout');
