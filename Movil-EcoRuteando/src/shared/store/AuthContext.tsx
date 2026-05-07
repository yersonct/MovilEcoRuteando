// src/shared/store/AuthContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Role = 'user' | 'admin';

type AuthState = {
  email: string | null;
  role: Role | null;
};

type AuthContextType = {
  auth: AuthState;
  setAuth: (value: AuthState) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({
    email: null,
    role: null,
  });

  return (
    <AuthContext.Provider value={{ auth, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}