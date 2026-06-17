import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getAllBorrowers = async () => {
  const response = await apiClient.get('/recommend/all');
  return response.data;
};

export const recommendStrategy = async (borrowerId) => {
  const response = await apiClient.post('/recommend', { borrowerId });
  return response.data;
};

export const explainSegmentation = async (borrowerId) => {
  const response = await apiClient.post('/explain', { borrowerId });
  return response.data;
};

export const generateMessage = async (borrowerId) => {
  const response = await apiClient.post('/generate-message', { borrowerId });
  return response.data;
};
