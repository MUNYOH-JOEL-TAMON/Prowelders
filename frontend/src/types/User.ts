export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  role: 'client' | 'welder' | 'admin';
  profileImage: string | null;
  isActive: boolean;
  emailVerified: boolean;
  preferredLanguage: 'en' | 'fr';
  createdAt: string;
  lastLogin: string | null;
}

export interface RegisterData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: 'client' | 'welder';
  preferred_language?: 'en' | 'fr';
}

export interface LoginData {
  email: string;
  password: string;
}
