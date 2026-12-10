import { api } from './client';

export function uploadImage(file) {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/uploads', formData).then(({ data }) => data.url);
}
