import axios from 'axios';

// In dev the Vite proxy forwards /api; VITE_API_URL is for a deployed API on another origin.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  withCredentials: true,
});

export function getErrorMessage(error) {
  if (error.response?.data?.error) return error.response.data.error;
  if (error.request && !error.response) return 'Cannot reach the server. Check your connection and try again.';
  return error.message;
}
