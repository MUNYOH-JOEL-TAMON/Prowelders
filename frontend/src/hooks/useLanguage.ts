import { useTranslation } from 'react-i18next';
import { useAuth } from './useAuth';
import api from '../services/api';

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const { user, isAuthenticated } = useAuth();

  const changeLanguage = async (lang: 'en' | 'fr') => {
    // Update i18next
    await i18n.changeLanguage(lang);
    
    // Store in localStorage
    localStorage.setItem('language', lang);
    
    // Update user preference in backend if authenticated
    if (isAuthenticated && user) {
      try {
        await api.put(`/users/${user.id}/language`, { language: lang });
      } catch (error) {
        console.error('Failed to update language preference:', error);
      }
    }
  };

  return {
    language: i18n.language as 'en' | 'fr',
    changeLanguage,
    t: i18n.t
  };
};
