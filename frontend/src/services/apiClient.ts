import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5077/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// You can add interceptors here for error handling or auth if needed in the future
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized error handling
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default apiClient;
