import api from './api';

export interface ProfileData {
  id?: number;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: string;
  preferred_language?: string;
  
  // Welder specific fields
  business_name?: string;
  bio?: string;
  years_of_experience?: number;
  hourly_rate?: number;
  address_line1?: string;
  city?: string;
  province?: string;
  postal_code?: string;
  is_mobile?: number;
}

export const profileService = {
  getProfile: async (): Promise<ProfileData> => {
    const response = await api.get('/profile');
    return response.data.data.profile;
  },
  
  updateProfile: async (data: Partial<ProfileData>): Promise<void> => {
    await api.put('/profile', data);
  }
};
