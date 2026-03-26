'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  isGhost: boolean;
  loginAsGhost: () => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isGhost, setIsGhost] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setIsGhost(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const loginAsGhost = () => {
    setIsGhost(true);
    setUser(null);
  };

  const logout = () => {
    auth.signOut();
    setIsGhost(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isGhost, loginAsGhost, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);