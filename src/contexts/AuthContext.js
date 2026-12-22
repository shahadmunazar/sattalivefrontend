'use client';

import React, { createContext, useContext, useSyncExternalStore } from 'react';

const AuthContext = createContext({
  isAuthenticated: false,
  ready: false,
  login: async () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://liveapi.sattalives.com/api';

const AUTH_EVENT = 'sattalive-auth-change';

function subscribeAuth(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener(AUTH_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(AUTH_EVENT, callback);
  };
}

function getAuthSnapshot() {
  return Boolean(window.localStorage.getItem('authToken'));
}

function getServerAuthSnapshot() {
  return false;
}

function subscribeHydrated() {
  return () => {};
}

export function AuthProvider({ children }) {
  const isAuthenticated = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getServerAuthSnapshot
  );
  const ready = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false
  );

  const login = async (mobile, password) => {
    const response = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mobile, password }),
    });

    const data = await response.json();

    if (response.ok && data?.token) {
      window.localStorage.setItem('authToken', data.token);
      window.dispatchEvent(new Event(AUTH_EVENT));
    } else {
      throw new Error(data?.message || 'Login failed');
    }
  };

  const logout = () => {
    window.localStorage.removeItem('authToken');
    window.dispatchEvent(new Event(AUTH_EVENT));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, ready, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
