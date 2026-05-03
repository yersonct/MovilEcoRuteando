import React, { createContext, useContext, useState, ReactNode } from 'react';

const AuthContext = createContext({ user: null as any, isLoading: false, login: (u: any) => {}, logout: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  return (
    <AuthContext.Provider value={{
      user,
      isLoading: false,
      login: (u: any) => setUser(u),
      logout: () => setUser(null),
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}