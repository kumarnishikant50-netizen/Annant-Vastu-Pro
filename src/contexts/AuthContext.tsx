import React, { createContext, useContext, useEffect, useState } from 'react';

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock user for now since Firebase is removed
    const mockUser: User = {
      uid: 'mock-user-123',
      email: 'user@example.com',
      displayName: 'Test User',
      photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TestUser',
    };
    setUser(mockUser);
    setLoading(false);
  }, []);

  const signIn = async () => {
    const mockUser: User = {
      uid: 'mock-user-123',
      email: 'user@example.com',
      displayName: 'Test User',
      photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TestUser',
    };
    setUser(mockUser);
  };

  const signOut = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
