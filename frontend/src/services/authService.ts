import api, { setToken, clearToken } from './api';
import type { ApiResponse, AuthResponse } from '../types/ApiResponse';
import type { RegisterData, LoginData } from '../types/User';

class AuthService {
  /**
   * Register a new user
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
    
    if (response.data.success && response.data.data) {
      // Store JWT token in memory
      setToken(response.data.data.token);
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Registration failed');
  }

  /**
   * Login user
   */
  async login(data: LoginData): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
    
    if (response.data.success && response.data.data) {
      // Store JWT token in memory
      setToken(response.data.data.token);
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Login failed');
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await api.post<ApiResponse>('/auth/logout');
    } finally {
      // Clear token from memory regardless of API response
      clearToken();
    }
  }

  /**
   * Refresh JWT token
   */
  async refreshToken(): Promise<string> {
    const response = await api.post<ApiResponse<{ token: string }>>('/auth/refresh');
    
    if (response.data.success && response.data.data?.token) {
      setToken(response.data.data.token);
      return response.data.data.token;
    }
    
    throw new Error('Token refresh failed');
  }
}

export default new AuthService();
