import React, { createContext, useContext, useState } from 'react';
import { disableGoogleAutoSelect } from './googleAuth';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  avatarUrl?: string;
  authProvider?: 'email' | 'google' | 'phone';
  googleId?: string;
  gstNumber?: string;
  companyName?: string;
  smsNotifications: boolean;
  whatsappAlerts: boolean;
  savedRoutes: string[];
}

export interface GoogleLoginPayload {
  email: string;
  name: string;
  avatarUrl?: string;
  googleId?: string;
}

export const ADMIN_EMAILS: readonly string[] = [
  'swastikcab3@gmail.com',
  'sumittiwari0307@gmail.com',
  'khushishah0318@gmail.com',
];

export const ADMIN_PHONES: readonly string[] = [
  '9921441318',
  '9327608588',
  '9173307039',
];

export const ADMIN_USERNAMES: readonly string[] = [
  'admin',
  'swastik',
  'swastikcab',
  'sumittiwari0307',
  'khushishah0318',
];

export const ADMIN_PASSWORDS: readonly string[] = [
  'swastik@2026',
  'admin@swastik',
  'swastik123',
  'admin123',
  '91733',
  'Swastik#2026',
];

export function isAuthorizedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const clean = email.trim().toLowerCase();
  return ADMIN_EMAILS.includes(clean);
}

export function isAuthorizedAdminPhone(phone?: string | null): boolean {
  if (!phone) return false;
  const digits = phone.replace(/\D/g, '').slice(-10);
  return ADMIN_PHONES.includes(digits);
}

export function isAuthorizedAdmin(email?: string | null, phone?: string | null): boolean {
  return isAuthorizedAdminEmail(email) || isAuthorizedAdminPhone(phone);
}

export function isValidAdminCredentials(identifier: string, pass: string): boolean {
  const cleanId = (identifier || '').trim().toLowerCase();
  const cleanDigits = (identifier || '').replace(/\D/g, '').slice(-10);
  const cleanPass = (pass || '').trim();

  const isUserMatch =
    ADMIN_USERNAMES.includes(cleanId) ||
    ADMIN_EMAILS.includes(cleanId) ||
    (cleanDigits.length >= 10 && ADMIN_PHONES.includes(cleanDigits));

  const isPassMatch = ADMIN_PASSWORDS.includes(cleanPass);
  return isUserMatch && isPassMatch;
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, pass: string) => boolean;
  loginWithGoogle: (payload: GoogleLoginPayload) => boolean;
  loginWithPhone: (phone: string, riderName?: string) => boolean;
  loginWithEmailOtp: (email: string, riderName?: string) => boolean;
  signup: (userData: Partial<UserProfile>, pass: string) => boolean;
  logout: () => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
}

const DEFAULT_ROUTES = [
  "Surat ➔ Mumbai Airport T2 (CSIA)",
  "Surat ➔ Ahmedabad SVPIA Airport",
  "Surat ➔ Statue of Unity (Kevadia)"
];

const DEFAULT_ACCOUNTS = [
  { name: "Prashant Zaveri", email: "prashant.zaveri@gmail.com", phone: "+91 98251 77210" },
  { name: "Bhavin Patel", email: "bhavin.patel84@gmail.com", phone: "+91 98982 45120" },
  { name: "Akshay Ghode", email: "akshay.ghode@gmail.com", phone: "+91 97241 88390" },
  { name: "Jayraj Shin", email: "jayraj.shin@outlook.com", phone: "+91 99042 11984" },
];

function formatNameFromEmail(email: string): string {
  const local = (email || '').split('@')[0] || '';
  if (!local) return 'Rider';
  const parts = local.split(/[._-]+/).filter(Boolean);
  if (parts.length > 0) {
    return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join(' ');
  }
  return local.charAt(0).toUpperCase() + local.slice(1).toLowerCase();
}

function lookupRegisteredUser(identifier: string): { name?: string; email?: string; phone?: string } | null {
  if (!identifier) return null;
  const clean = identifier.trim().toLowerCase();
  const digits = identifier.replace(/\D/g, '').slice(-10);

  try {
    const stored = localStorage.getItem('swastik_registered_users');
    const users = stored ? JSON.parse(stored) : [];
    if (Array.isArray(users)) {
      const match = users.find((u: any) => {
        if (!u) return false;
        const uEmail = (u.email || '').toLowerCase().trim();
        const uPhone = (u.phone || '').replace(/\D/g, '').slice(-10);
        const uName = (u.name || '').toLowerCase().trim();
        if (clean && uEmail === clean) return true;
        if (digits && digits.length >= 10 && uPhone === digits) return true;
        if (clean && uName === clean) return true;
        return false;
      });
      if (match) {
        return { name: match.name, email: match.email, phone: match.phone };
      }
    }
  } catch {}

  const fallbackMatch = DEFAULT_ACCOUNTS.find((u) => {
    const uEmail = u.email.toLowerCase().trim();
    const uPhone = u.phone.replace(/\D/g, '').slice(-10);
    if (clean && uEmail === clean) return true;
    if (digits && digits.length >= 10 && uPhone === digits) return true;
    return false;
  });

  return fallbackMatch || null;
}

function syncWithRegisteredUsers(profile: UserProfile) {
  try {
    const stored = localStorage.getItem('swastik_registered_users');
    let users = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(users)) users = [];

    const cleanEmail = (profile.email || '').toLowerCase().trim();
    const cleanDigits = (profile.phone || '').replace(/\D/g, '').slice(-10);

    const existingIndex = users.findIndex((u: any) => {
      const uEmail = (u.email || '').toLowerCase().trim();
      const uPhone = (u.phone || '').replace(/\D/g, '').slice(-10);
      return (cleanEmail && uEmail === cleanEmail) || (cleanDigits && cleanDigits.length >= 10 && uPhone === cleanDigits);
    });

    if (existingIndex >= 0) {
      users[existingIndex] = {
        ...users[existingIndex],
        name: profile.name || users[existingIndex].name,
        email: profile.email || users[existingIndex].email,
        phone: profile.phone || users[existingIndex].phone,
        lastLogin: 'Just now',
        loginCount: (users[existingIndex].loginCount || 1) + 1,
      };
    } else {
      users.unshift({
        id: `usr-${Date.now()}`,
        name: profile.name || 'New Rider',
        email: profile.email,
        phone: profile.phone || '',
        createdAt: new Date().toISOString().split('T')[0],
        loginCount: 1,
        lastLogin: 'Just now',
      });
    }
    localStorage.setItem('swastik_registered_users', JSON.stringify(users));
  } catch {}
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem('swastik_cab_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Clear previous legacy auto-assigned dummy Dispatch account so user can sign in with their real name
        if (parsed?.name === 'Swastik Cab Dispatch' && parsed?.email === 'swastikcab6@gmail.com') {
          localStorage.removeItem('swastik_cab_user');
          return null;
        }
        if (parsed && parsed.name) {
          return parsed;
        }
      }
      return null;
    } catch {
      return null;
    }
  });

  const login = (identifier: string, _pass: string): boolean => {
    const clean = (identifier || '').trim();
    const registered = lookupRegisteredUser(clean);
    const isEmail = clean.includes('@');
    const digitsOnly = clean.replace(/\D/g, '').slice(-10);
    const isAdminCredential = isValidAdminCredentials(clean, _pass);

    let resolvedName = '';
    let resolvedEmail = '';
    let resolvedPhone = '';

    if (isAdminCredential) {
      if (clean.toLowerCase() === 'khushishah0318' || clean.toLowerCase() === 'khushishah0318@gmail.com') {
        resolvedName = 'Khushi Shah (Admin)';
        resolvedEmail = 'khushishah0318@gmail.com';
        resolvedPhone = '+91 91733 07039';
      } else if (clean.toLowerCase() === 'sumittiwari0307' || clean.toLowerCase() === 'sumittiwari0307@gmail.com') {
        resolvedName = 'Sumit Tiwari (Admin)';
        resolvedEmail = 'sumittiwari0307@gmail.com';
        resolvedPhone = '+91 93276 08588';
      } else if (clean.toLowerCase() === 'swastikcab3@gmail.com' || clean.toLowerCase() === 'swastikcab3') {
        resolvedName = 'Swastik Cab Admin';
        resolvedEmail = 'swastikcab3@gmail.com';
        resolvedPhone = '+91 99214 41318';
      } else if (ADMIN_PHONES.includes(digitsOnly)) {
        resolvedName = 'Swastik Administrator';
        resolvedEmail = 'swastikcab3@gmail.com';
        resolvedPhone = `+91 ${digitsOnly.slice(0, 5)} ${digitsOnly.slice(5)}`;
      } else {
        resolvedName = 'Swastik Administrator';
        resolvedEmail = 'swastikcab3@gmail.com';
        resolvedPhone = '+91 91733 07039';
      }
    } else {
      if (registered?.name) {
        resolvedName = registered.name;
      } else if (isEmail) {
        resolvedName = formatNameFromEmail(clean);
      } else if (digitsOnly) {
        resolvedName = `Rider ${digitsOnly.slice(-4)}`;
      } else if (clean) {
        resolvedName = clean;
      } else {
        resolvedName = 'Rider';
      }

      resolvedEmail = registered?.email || (isEmail ? clean.toLowerCase() : (digitsOnly ? `rider${digitsOnly.slice(-4)}@swastikcab.com` : 'rider@swastikcab.com'));
      resolvedPhone = registered?.phone || (digitsOnly ? `+91 ${digitsOnly.slice(0, 5)} ${digitsOnly.slice(5)}` : '');
    }

    const loggedUser: UserProfile = {
      name: resolvedName,
      email: resolvedEmail,
      phone: resolvedPhone,
      city: 'Surat',
      address: '',
      gstNumber: '',
      companyName: '',
      authProvider: 'email',
      smsNotifications: true,
      whatsappAlerts: true,
      savedRoutes: DEFAULT_ROUTES,
    };

    setUser(loggedUser);
    localStorage.setItem('swastik_cab_user', JSON.stringify(loggedUser));
    syncWithRegisteredUsers(loggedUser);
    return true;
  };

  const loginWithGoogle = (payload: GoogleLoginPayload): boolean => {
    let existingProfile: Partial<UserProfile> = {};
    try {
      const stored = localStorage.getItem('swastik_cab_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.email?.toLowerCase() === payload.email.toLowerCase()) {
          existingProfile = parsed;
        }
      }
    } catch {}

    const registered = lookupRegisteredUser(payload.email);
    const resolvedName = payload.name?.trim() || existingProfile.name || registered?.name || formatNameFromEmail(payload.email);

    const googleUser: UserProfile = {
      name: resolvedName,
      email: payload.email.trim().toLowerCase(),
      phone: existingProfile.phone || registered?.phone || '',
      city: existingProfile.city || 'Surat',
      address: existingProfile.address || '',
      gstNumber: existingProfile.gstNumber || '',
      companyName: existingProfile.companyName || '',
      avatarUrl: payload.avatarUrl || existingProfile.avatarUrl,
      googleId: payload.googleId || existingProfile.googleId,
      authProvider: 'google',
      smsNotifications: true,
      whatsappAlerts: true,
      savedRoutes: existingProfile.savedRoutes || DEFAULT_ROUTES,
    };

    setUser(googleUser);
    localStorage.setItem('swastik_cab_user', JSON.stringify(googleUser));
    syncWithRegisteredUsers(googleUser);
    return true;
  };

  const loginWithPhone = (rawPhone: string, riderName?: string): boolean => {
    let existingProfile: Partial<UserProfile> = {};
    const digitsOnly = rawPhone.replace(/\D/g, '').slice(-10);
    const formattedPhone = `+91 ${digitsOnly.slice(0, 5)} ${digitsOnly.slice(5)}`;
    
    try {
      const stored = localStorage.getItem('swastik_cab_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.phone?.replace(/\D/g, '').slice(-10) === digitsOnly) {
          existingProfile = parsed;
        }
      }
    } catch {}

    const registered = lookupRegisteredUser(rawPhone);
    const defaultName = riderName?.trim() || existingProfile.name || registered?.name || `Rider ${digitsOnly.slice(-4)}`;

    const phoneUser: UserProfile = {
      name: defaultName,
      email: existingProfile.email || registered?.email || (isAuthorizedAdminPhone(digitsOnly) ? 'swastikcab3@gmail.com' : `rider${digitsOnly.slice(-4)}@swastikcab.com`),
      phone: formattedPhone,
      city: existingProfile.city || 'Surat',
      address: existingProfile.address || '',
      gstNumber: existingProfile.gstNumber || '',
      companyName: existingProfile.companyName || '',
      avatarUrl: existingProfile.avatarUrl,
      authProvider: 'phone',
      smsNotifications: true,
      whatsappAlerts: true,
      savedRoutes: existingProfile.savedRoutes || DEFAULT_ROUTES,
    };

    setUser(phoneUser);
    localStorage.setItem('swastik_cab_user', JSON.stringify(phoneUser));
    syncWithRegisteredUsers(phoneUser);
    return true;
  };

  const loginWithEmailOtp = (userEmail: string, riderName?: string): boolean => {
    let existingProfile: Partial<UserProfile> = {};
    const cleanEmail = userEmail.trim().toLowerCase();
    try {
      const stored = localStorage.getItem('swastik_cab_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.email?.toLowerCase() === cleanEmail) {
          existingProfile = parsed;
        }
      }
    } catch {}

    const registered = lookupRegisteredUser(cleanEmail);
    const defaultName = riderName?.trim() || existingProfile.name || registered?.name || formatNameFromEmail(cleanEmail);

    const emailOtpUser: UserProfile = {
      name: defaultName,
      email: cleanEmail,
      phone: existingProfile.phone || registered?.phone || '',
      city: existingProfile.city || 'Surat',
      address: existingProfile.address || '',
      gstNumber: existingProfile.gstNumber || '',
      companyName: existingProfile.companyName || '',
      avatarUrl: existingProfile.avatarUrl,
      authProvider: 'email',
      smsNotifications: true,
      whatsappAlerts: true,
      savedRoutes: existingProfile.savedRoutes || DEFAULT_ROUTES,
    };

    setUser(emailOtpUser);
    localStorage.setItem('swastik_cab_user', JSON.stringify(emailOtpUser));
    syncWithRegisteredUsers(emailOtpUser);
    return true;
  };

  const signup = (userData: Partial<UserProfile>, _pass: string): boolean => {
    const cleanEmail = (userData.email || '').trim().toLowerCase();
    const cleanName = (userData.name || '').trim() || (cleanEmail ? formatNameFromEmail(cleanEmail) : 'New Rider');

    const newUser: UserProfile = {
      name: cleanName,
      email: cleanEmail || "rider@swastikcab.com",
      phone: (userData.phone || "").trim(),
      city: userData.city || "Surat",
      address: userData.address || "",
      companyName: userData.companyName || "",
      gstNumber: userData.gstNumber || "",
      avatarUrl: userData.avatarUrl,
      authProvider: 'email',
      smsNotifications: true,
      whatsappAlerts: true,
      savedRoutes: DEFAULT_ROUTES,
    };

    setUser(newUser);
    localStorage.setItem('swastik_cab_user', JSON.stringify(newUser));
    syncWithRegisteredUsers(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('swastik_cab_user');
    disableGoogleAutoSelect();
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    if (!user) return;
    const merged = { ...user, ...updated };
    setUser(merged);
    localStorage.setItem('swastik_cab_user', JSON.stringify(merged));
    syncWithRegisteredUsers(merged);
  };

  const isAdmin = isAuthorizedAdmin(user?.email, user?.phone);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isAdmin, login, loginWithGoogle, loginWithPhone, loginWithEmailOtp, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
