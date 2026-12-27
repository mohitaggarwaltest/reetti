/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * REETTI RIWAAJ — AUTHENTICATION CONTEXT
 * Shadi Aapki, Sajawat Hamari!
 * 
 * Powered by Google Apps Script Backend API & Google Sheets Database.
 * Replaces Firebase Authentication completely with secure server-side verification.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile } from '../types/index.ts';
import { authApi, getCachedUser, clearSessionToken } from '../services/api.ts';

// Configured list of administrative emails for client-side hint only.
// Authoritative role validation is always enforced server-side by Google Apps Script.
export const ADMIN_EMAILS: string[] = [
  'admin@reetiriwaaj.com',
  'mohitaggarwalcontact@gmail.com',
  ...(import.meta.env.VITE_ADMIN_EMAIL ? [import.meta.env.VITE_ADMIN_EMAIL.toLowerCase().trim()] : [])
];

export const checkIsAdmin = (email?: string | null): boolean => {
  if (!email) return false;
  const normalized = email.toLowerCase().trim();
  return ADMIN_EMAILS.includes(normalized) || normalized.startsWith('admin@');
};

interface AuthContextType {
  currentUser: UserProfile | null;
  firebaseUser: null; // Backwards compatibility placeholder
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (fullName: string, email: string, phone: string, password: string) => Promise<void>;
  loginWithGoogle?: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (updatedData: Partial<UserProfile>) => Promise<void>;
  quickLoginAs?: (role: 'admin' | 'user') => void;
  isAdmin: boolean;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => getCachedUser());
  const [loading, setLoading] = useState<boolean>(true);

  // Verify session with Apps Script backend on initial boot
  const refreshUser = useCallback(async () => {
    try {
      const verifiedUser = await authApi.verifySession();
      setCurrentUser(verifiedUser);
    } catch (err) {
      console.warn('Session verification note:', err);
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await authApi.login(email, password);
      if (!res.success || !res.data?.user) {
        throw new Error(res.message || 'Login failed. Please verify your credentials.');
      }
      setCurrentUser(res.data.user);
    } finally {
      setLoading(false);
    }
  };

  const signup = async (fullName: string, email: string, phone: string, password: string) => {
    setLoading(true);
    try {
      const res = await authApi.register(fullName, email, phone, password);
      if (!res.success || !res.data?.user) {
        throw new Error(res.message || 'Signup failed. Please try again.');
      }
      setCurrentUser(res.data.user);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authApi.logout();
    } finally {
      clearSessionToken();
      setCurrentUser(null);
      setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    const res = await authApi.requestPasswordReset(email);
    if (!res.success) {
      throw new Error(res.message || 'Password reset request failed.');
    }
  };

  const updateProfile = async (updatedData: Partial<UserProfile>) => {
    if (!currentUser) throw new Error('No authenticated user session.');
    const res = await authApi.updateProfile({
      fullName: updatedData.fullName,
      phone: updatedData.phone
    });
    if (!res.success) {
      throw new Error(res.message || 'Profile update failed.');
    }
    if (res.data?.user) {
      setCurrentUser(res.data.user);
    } else {
      setCurrentUser(prev => prev ? { ...prev, ...updatedData } : null);
    }
  };

  // Graceful fallback for components that might still reference loginWithGoogle
  const loginWithGoogle = async () => {
    throw new Error('Google Sign-In is disabled. Please use your Reetti Riwaaj email and password.');
  };

  const quickLoginAs = () => {
    // Deprecated no-op
  };

  const isAdmin = currentUser?.role === 'admin' || (currentUser?.email ? checkIsAdmin(currentUser.email) : false);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        firebaseUser: null,
        loading,
        login,
        signup,
        loginWithGoogle,
        logout,
        resetPassword,
        updateProfile,
        quickLoginAs,
        isAdmin,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
