import { apiRequest } from './apiClient';

export const fetchSiteData = async () => {
  const response = await apiRequest('/api/site-data');
  return response?.data ?? response;
};

export const updateSiteData = async (data) => {
  const response = await apiRequest('/api/site-data', {
    method: 'PUT',
    body: { data },
    admin: true
  });
  return response?.data ?? data;
};

export const resetSiteData = async () => {
  const response = await apiRequest('/api/site-data/reset', {
    method: 'POST',
    admin: true
  });
  return response?.data ?? response;
};
