import apiClient from '../api/client';
import {
  AuthResponse,
  ConfirmPasswordResetRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
} from '../types';
import { withErrorHandling } from '../utils';

class AuthService {
  login(payload: LoginRequest): Promise<AuthResponse> {
    return withErrorHandling(() => apiClient.post<AuthResponse>('/auth/login', payload));
  }

  register(payload: RegisterRequest): Promise<AuthResponse> {
    return withErrorHandling(() => apiClient.post<AuthResponse>('/auth/register', payload));
  }

  refresh(): Promise<AuthResponse> {
    return withErrorHandling(() => apiClient.post<AuthResponse>('/auth/refresh'));
  }

  getProfile(): Promise<AuthResponse['user']> {
    return withErrorHandling(() => apiClient.get<AuthResponse['user']>('/auth/profile'));
  }

  logout(): Promise<void> {
    return withErrorHandling(() => apiClient.post<void>('/auth/logout'));
  }

  requestPasswordReset(payload: ResetPasswordRequest): Promise<void> {
    return withErrorHandling(() => apiClient.post<void>('/auth/password/reset', payload));
  }

  confirmPasswordReset(payload: ConfirmPasswordResetRequest): Promise<void> {
    return withErrorHandling(() => apiClient.post<void>('/auth/password/reset/confirm', payload));
  }
}

export const authService = new AuthService();
