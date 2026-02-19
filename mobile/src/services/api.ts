import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { AuthResponse, Product, ProductsResponse, LoginCredentials, RegisterCredentials } from '../types';

const API_BASE_URL = 'http://localhost:5000/api'; // Change this to your backend URL

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    const { token, user } = response.data.data;
    await SecureStore.setItemAsync('token', token);
    return { token, user };
  },

  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', credentials);
    const { token, user } = response.data.data;
    await SecureStore.setItemAsync('token', token);
    return { token, user };
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data.data.user;
  },

  logout: async () => {
    await SecureStore.deleteItemAsync('token');
  },

  getToken: async () => {
    return await SecureStore.getItemAsync('token');
  },
};

export const productAPI = {
  getProducts: async (page = 1, search = ''): Promise<ProductsResponse> => {
    const params = new URLSearchParams();
    params.append('page', String(page));
    params.append('limit', '10');
    if (search) params.append('search', search);
    
    const response = await api.get(`/products?${params.toString()}`);
    return response.data.data;
  },

  getProduct: async (id: string): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data.data.product;
  },
};

export const favoriteAPI = {
  getFavorites: async (page = 1): Promise<ProductsResponse> => {
    const response = await api.get(`/favorites?page=${page}&limit=10`);
    return response.data.data;
  },

  addFavorite: async (productId: string) => {
    await api.post('/favorites', { productId });
  },

  removeFavorite: async (productId: string) => {
    await api.delete(`/favorites/${productId}`);
  },

  checkFavorite: async (productId: string): Promise<boolean> => {
    const response = await api.get(`/favorites/check/${productId}`);
    return response.data.data.isFavorite;
  },
};

export default api;
