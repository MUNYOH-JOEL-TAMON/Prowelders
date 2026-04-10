import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTranslation } from 'react-i18next';
import Input from '../common/Input';
import Button from '../common/Button';

const RegisterForm = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    first_name: '',
    last_name: '',
    phone: '',
    role: 'client' as 'client' | 'welder',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = t('validation.required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('validation.emailInvalid');
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = t('validation.required');
    } else {
      if (formData.password.length < 8) {
        newErrors.password = t('validation.passwordMin');
      } else if (!/[A-Z]/.test(formData.password)) {
        newErrors.password = t('validation.passwordUppercase');
      } else if (!/[a-z]/.test(formData.password)) {
        newErrors.password = t('validation.passwordLowercase');
      } else if (!/[0-9]/.test(formData.password)) {
        newErrors.password = t('validation.passwordNumber');
      } else if (!/[^A-Za-z0-9]/.test(formData.password)) {
        newErrors.password = t('validation.passwordSpecial');
      }
    }

    // Confirm password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t('validation.passwordMatch');
    }

    // First name
    if (!formData.first_name) {
      newErrors.first_name = t('validation.required');
    }

    // Last name
    if (!formData.last_name) {
      newErrors.last_name = t('validation.required');
    }

    // Phone validation (optional but must be valid if provided)
    if (formData.phone && !/^[\d\s\-\(\)\.]+$/.test(formData.phone)) {
      newErrors.phone = t('validation.phoneInvalid');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const { confirmPassword, ...registerData } = formData;
      const user = await register(registerData);
      setSuccessMessage(t('auth.registerSuccess'));
      
      // Redirect based on role
      setTimeout(() => {
        if (user.role === 'client') {
          navigate('/');
        } else {
          navigate('/dashboard');
        }
      }, 1000);
    } catch (error: any) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else {
        setErrors({ general: error.response?.data?.message || 'Registration failed. Please try again.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto text-white">
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF8C00]/30 transition-all duration-300 shadow-2xl rounded-xl p-8">
        <h2 className="text-3xl font-extrabold uppercase tracking-wide text-center mb-6">{t('auth.registerTitle')}</h2>
        
        {errors.general && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg text-sm font-semibold">
            {errors.general}
          </div>
        )}
        
        {successMessage && (
          <div className="mb-4 p-3 bg-green-500/10 border border-green-500/50 text-green-400 rounded-lg text-sm font-semibold">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="first_name"
              type="text"
              label={t('auth.firstName')}
              placeholder={t('auth.firstName')}
              value={formData.first_name}
              onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
              error={errors.first_name}
              className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              required
            />

            <Input
              id="last_name"
              type="text"
              label={t('auth.lastName')}
              placeholder={t('auth.lastName')}
              value={formData.last_name}
              onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
              error={errors.last_name}
              className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              required
            />
          </div>

          <Input
            id="email"
            type="email"
            label={t('auth.email')}
            placeholder={t('auth.email')}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
            required
          />

          <Input
            id="phone"
            type="tel"
            label={t('auth.phoneOptional')}
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            error={errors.phone}
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
          />

          <Input
            id="password"
            type="password"
            label={t('auth.password')}
            placeholder={t('auth.password')}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            error={errors.password}
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
            required
          />

          <Input
            id="confirmPassword"
            type="password"
            label={t('auth.confirmPassword')}
            placeholder={t('auth.confirmPassword')}
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              {t('auth.role')}
            </label>
            <div className="flex gap-4 text-sm font-medium">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="client"
                  checked={formData.role === 'client'}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as 'client' | 'welder' })}
                  className="mr-2 text-[#FF8C00] focus:ring-[#FF8C00] bg-[#111] border-[#333]"
                />
                <span>{t('auth.client')}</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="welder"
                  checked={formData.role === 'welder'}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as 'client' | 'welder' })}
                  className="mr-2 text-[#FF8C00] focus:ring-[#FF8C00] bg-[#111] border-[#333]"
                />
                <span>{t('auth.welder')}</span>
              </label>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full mt-4 font-bold uppercase tracking-widest bg-[#FF8C00] text-black hover:bg-white"
            isLoading={isLoading}
          >
            {t('auth.registerButton')}
          </Button>
        </form>

        <div className="mt-6 text-center pt-6 border-t border-[#2A2A2A]">
          <p className="text-sm text-gray-400 font-medium">
            {t('auth.hasAccount')}{' '}
            <a href="/login" className="text-[#FF8C00] hover:text-white transition-colors uppercase tracking-widest text-xs font-bold ml-1">
              {t('auth.loginHere')}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
