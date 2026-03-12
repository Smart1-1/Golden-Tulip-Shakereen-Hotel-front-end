import { apiRequest } from './apiClient';

export const uploadImageFile = async (file) => {
  const formData = new FormData();
  formData.append('image', file);

  const response = await apiRequest('/api/uploads/images', {
    method: 'POST',
    body: formData,
    admin: true
  });

  return response?.data ?? response;
};
