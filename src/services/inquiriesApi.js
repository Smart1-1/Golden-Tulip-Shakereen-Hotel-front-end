import { apiRequest } from './apiClient';

export const submitContactRequest = async (payload) => {
  const response = await apiRequest('/api/contact-requests', {
    method: 'POST',
    body: payload
  });
  return response?.data ?? response;
};

export const submitBookingRequest = async (payload) => {
  const response = await apiRequest('/api/booking-requests', {
    method: 'POST',
    body: payload
  });
  return response?.data ?? response;
};
