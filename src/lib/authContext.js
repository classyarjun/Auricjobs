'use client';

import { createContext, useContext, useCallback, useSyncExternalStore } from 'react';
import { getUserFromStorage, setUserToStorage, removeUserFromStorage } from './auth';
import apiClient from './api';

const AuthContext = createContext(null);
const serverSnapshot = { user: null, loading: true };
const authListeners = new Set();
let clientSnapshot = null;

const getSnapshot = () => {
  if (typeof window === 'undefined') return serverSnapshot;
  if (!clientSnapshot) {
    clientSnapshot = { user: getUserFromStorage(), loading: false };
  }
  return clientSnapshot;
};

const subscribe = (listener) => {
  authListeners.add(listener);
  return () => authListeners.delete(listener);
};

const saveUser = (user) => {
  if (user) {
    setUserToStorage(user);
  } else {
    removeUserFromStorage();
  }
  clientSnapshot = { user, loading: false };
  authListeners.forEach((listener) => listener());
};

export function AuthProvider({ children }) {
  const { user, loading } = useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);

  const login = useCallback((userData) => saveUser(userData), []);

  const logout = useCallback(async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      try {
        await apiClient.post('/auth/logout');
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    if (typeof window !== 'undefined') localStorage.removeItem('token');
    saveUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}