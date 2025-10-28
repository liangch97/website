import { useCallback } from 'react';

import { authService } from '../services';
import { useAuthStore } from '../state';
import { LoginRequest, RegisterRequest } from '../types';
import { toastManager } from '../utils';
import { useAsync } from './useAsync';

export const useAuth = () => {
  const { user, token, isAuthenticated, status, error, setAuth, setUser, clearAuth, setStatus, setError } = useAuthStore();

  const loginAsync = useAsync(authService.login, {
    onSuccess: (response) => {
      setAuth(response);
      toastManager.publishSuccess('Successfully logged in');
    },
    onError: (apiError) => {
      setStatus('error');
      setError(apiError.message);
      toastManager.publishError(apiError.message);
    },
  });

  const registerAsync = useAsync(authService.register, {
    onSuccess: (response) => {
      setAuth(response);
      toastManager.publishSuccess('Account created successfully');
    },
    onError: (apiError) => {
      setStatus('error');
      setError(apiError.message);
      toastManager.publishError(apiError.message);
    },
  });

  const logoutAsync = useAsync(authService.logout, {
    onSuccess: () => {
      clearAuth();
      toastManager.publishSuccess('Successfully logged out');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const refreshAsync = useAsync(authService.refresh, {
    onSuccess: (response) => {
      setAuth(response);
    },
    onError: () => {
      clearAuth();
    },
  });

  const getProfileAsync = useAsync(authService.getProfile, {
    onSuccess: (profile) => {
      setUser(profile);
      setStatus('authenticated');
      setError(undefined);
    },
    onError: (apiError) => {
      setStatus('error');
      setError(apiError.message);
      toastManager.publishError(apiError.message);
    },
  });

  const login = useCallback(
    (payload: LoginRequest) => {
      setStatus('loading');
      setError(undefined);
      return loginAsync.execute(payload);
    },
    [loginAsync, setError, setStatus]
  );

  const register = useCallback(
    (payload: RegisterRequest) => {
      setStatus('loading');
      setError(undefined);
      return registerAsync.execute(payload);
    },
    [registerAsync, setError, setStatus]
  );

  const logout = useCallback(() => {
    setStatus('loading');
    return logoutAsync.execute().finally(() => {
      setStatus('idle');
      setError(undefined);
    });
  }, [logoutAsync, setError, setStatus]);

  const refresh = useCallback(() => {
    setStatus('loading');
    return refreshAsync
      .execute()
      .then((response) => {
        if (response) {
          setStatus('authenticated');
          setError(undefined);
        }
        return response;
      })
      .catch((err) => {
        setStatus('error');
        throw err;
      });
  }, [refreshAsync, setError, setStatus]);

  const getProfile = useCallback(() => {
    return getProfileAsync.execute();
  }, [getProfileAsync]);

  return {
    user,
    token,
    isAuthenticated,
    status,
    login,
    register,
    logout,
    refresh,
    getProfile,
    isLoading: loginAsync.isLoading || registerAsync.isLoading || refreshAsync.isLoading,
    error: error || loginAsync.error || registerAsync.error,
  };
};
