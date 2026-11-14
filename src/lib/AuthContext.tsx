import React, { createContext, useContext, useState } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  gstNumber?: string;
  companyName?: string;
  smsNotifications: boolean;
  whatsappAlerts: boolean;
  savedRoutes: string[];
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => boolean;
  signup: (userData: Partial<UserProfile>, pass: string) => boolean;
  logout: () => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
}

const DEFAULT_USER: UserProfile = {
  name: "Prashant Zaveri",
  email: "prashant.zaveri@gmail.com",
  phone: "+91 98251 77210",
  city: "Surat",
  address: "Flat 402, Royal Star Township, Deladva Gam, Surat 394210",
  gstNumber: "24AAECZ1234F1Z5",
  companyName: "Zaveri Gems & Exports",
  smsNotifications: true,
  whatsappAlerts: true,
  savedRoutes: [
    "Surat ➔ Mumbai Airport T2 (CSIA)",
    "Surat ➔ Ahmedabad SVPIA Airport",
    "Surat ➔ Statue of Unity (Kevadia)"
  ]
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem('swastik_cab_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = (email: string, _pass: string): boolean => {
    // Client-side authentication simulation with persistent storage
    const loggedUser: UserProfile = {
      ...DEFAULT_USER,
      email: email || DEFAULT_USER.email,
    };
    setUser(loggedUser);
    localStorage.setItem('swastik_cab_user', JSON.stringify(loggedUser));
    return true;
  };

  const signup = (userData: Partial<UserProfile>, _pass: string): boolean => {
    const newUser: UserProfile = {
      ...DEFAULT_USER,
      ...userData,
      name: userData.name || "New Rider",
      email: userData.email || "rider@swastikcab.com",
      phone: userData.phone || "+91 91733 07039",
    };
    setUser(newUser);
    localStorage.setItem('swastik_cab_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('swastik_cab_user');
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    if (!user) return;
    const merged = { ...user, ...updated };
    setUser(merged);
    localStorage.setItem('swastik_cab_user', JSON.stringify(merged));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
