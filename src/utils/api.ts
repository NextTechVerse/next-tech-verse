import axios from 'axios';
import Cookies from 'js-cookie';
import { Article, User } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const apiClient = {
  auth: {
    login: async (email: string, password: string): Promise<User> => {
      const response = await api.post('/auth/login', { email, password });
      const { user, token } = response.data;
      Cookies.set('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    },
    
    register: async (email: string, name: string, password: string): Promise<User> => {
      const response = await api.post('/auth/register', { email, name, password });
      const { user, token } = response.data;
      Cookies.set('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    },
    
    getUser: async (): Promise<User | null> => {
      const userJson = localStorage.getItem('user');
      return userJson ? JSON.parse(userJson) : null;
    },
    
    logout: async (): Promise<void> => {
      Cookies.remove('token');
      localStorage.removeItem('user');
    },
  },
  
  articles: {
    getAll: async (): Promise<Article[]> => {
      const response = await api.get('/articles');
      return response.data;
    },
    
    getByCategory: async (category: string): Promise<Article[]> => {
      const response = await api.get(`/articles/${category}`);
      return response.data;
    },
    
    getById: async (id: string): Promise<Article | undefined> => {
      const response = await api.get(`/articles/${id}`);
      return response.data;
    },
    
    sendSummaryToEmail: async (articleId: string, email: string): Promise<boolean> => {
      const response = await api.post('/articles/send-summary', { articleId, email });
      return response.data.success;
    },
  },
  
  translation: {
    translateToHindi: async (text: string): Promise<string> => {
      const response = await api.post('/translate', { text });
      return response.data.translatedText;
    },
  },
};

export { api }