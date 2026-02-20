import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Replace with your actual API base URL
const BASE_URL = 'https://your-api.example.com/api';

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT access token
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const tokensRaw = await AsyncStorage.getItem('auth_tokens');
    if (tokensRaw) {
      const tokens = JSON.parse(tokensRaw);
      if (tokens?.accessToken) {
        config.headers.Authorization = `Bearer ${tokens.accessToken}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor — basic error handling
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    // You can add token refresh logic here if needed
    return Promise.reject(error);
  },
);

export default api;
