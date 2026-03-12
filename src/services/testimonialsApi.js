import { apiRequest } from './apiClient';

export const submitPublicTestimonial = async (payload) => {
  const response = await apiRequest('/api/testimonials', {
    method: 'POST',
    body: payload
  });

  return response?.data?.testimonial ?? response?.data ?? response;
};
