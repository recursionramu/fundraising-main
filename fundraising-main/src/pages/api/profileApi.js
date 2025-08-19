import axios from 'axios';

// Utility to get token (assuming you save JWT in localStorage after login)
const getToken = () => localStorage.getItem('token');

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // change if your backend runs elsewhere
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers['Authorization'] = token;
  return config;
});

export const getProfile = () => api.get('/profile');
export const updateProfile = (data) => api.put('/profile', data);
export const uploadAvatar = (file) => {
  const formData = new FormData();
  formData.append('avatar', file);
  return api.post('/profile/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const addFamilyMember = (member) => api.post('/profile/family', member);
export const updateFamilyMember = (id, member) => api.put(`/profile/family/${id}`, member);
export const deleteFamilyMember = (id) => api.delete(`/profile/family/${id}`);
