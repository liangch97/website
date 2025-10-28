/* eslint-disable react-refresh/only-export-components */
import { createContext, ReactNode, useEffect, useState } from 'react';
import { User, UpdateProfileData, ChangePasswordData } from '@/types';
import { mockUser } from '@/lib/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: UpdateProfileData) => Promise<void>;
  changePassword: (data: ChangePasswordData) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      const { user } = JSON.parse(storedAuth);
      setUser(user);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (email === mockUser.email && password === 'password') {
      const authData = { user: mockUser };
      localStorage.setItem('auth', JSON.stringify(authData));
      setUser(mockUser);
    } else {
      throw new Error('Invalid email or password');
    }
  };

  const logout = () => {
    localStorage.removeItem('auth');
    setUser(null);
  };

  const updateProfile = async (data: UpdateProfileData) => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (!user) {
      throw new Error('Not authenticated');
    }

    const updatedUser: User = {
      ...user,
      name: data.name ?? user.name,
      phone: data.phone ?? user.phone,
      address: data.address ?? user.address,
    };

    const authData = { user: updatedUser };
    localStorage.setItem('auth', JSON.stringify(authData));
    setUser(updatedUser);
  };

  const changePassword = async (data: ChangePasswordData) => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (data.currentPassword !== 'password') {
      throw new Error('Current password is incorrect');
    }

    if (data.newPassword.length < 8) {
      throw new Error('New password must be at least 8 characters');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
