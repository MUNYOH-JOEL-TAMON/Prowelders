import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Input from '../common/Input';
import Button from '../common/Button';

const RegisterForm = () => {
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
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else {
      if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters';
      } else if (!/[A-Z]/.test(formData.password)) {
        newErrors.password = 'Password must contain at least one uppercase letter';
      } else if (!/[a-z]/.test(formData.password)) {
        newErrors.password = 'Password must contain at least one lowercase letter';
      } else if (!/[0-9]/.test(formData.password)) {
        newErrors.password = 'Password must contain at least one number';
      } else if (!/[^A-Za-z0-9]/.test(formData.password)) {
        newErrors.password = 'Password must contain at least one special character';
      }
    }

    // Confirm password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // First name
    if (!formData.first_name) {
      newErrors.first_name = 'First name is required';
    }

    // Last name
    if (!formData.last_name) {
      newErrors.last_name = 'Last name is required';
    }

    // Phone validation (optional but must be valid if provided)
    if (formData.phone && !/^[\d\s\-\(\)\.]+$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format';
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
      setSuccessMessage('Registration successful! Redirecting...');
      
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
        <h2 className="text-3xl font-extrabold uppercase tracking-wide text-center mb-6">Register <span className="text-[#FF8C00]">HQ</span></h2>
        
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
              label="First Name"
              placeholder="John"
              value={formData.first_name}
              onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
              error={errors.first_name}
              className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              required
            />

            <Input
              id="last_name"
              type="text"
              label="Last Name"
              placeholder="Doe"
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
            label="Email"
            placeholder="john.doe@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
            required
          />

          <Input
            id="phone"
            type="tel"
            label="Phone (Optional)"
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            error={errors.phone}
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
          />

          <Input
            id="password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            error={errors.password}
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
            required
          />

          <Input
            id="confirmPassword"
            type="password"
            label="Confirm Password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              I am a:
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
                <span>Client (Looking for welders)</span>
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
                <span>Welder (Offering services)</span>
              </label>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full mt-4 font-bold uppercase tracking-widest bg-[#FF8C00] text-black hover:bg-white"
            isLoading={isLoading}
          >
            Register Account
          </Button>
        </form>

        <div className="mt-6 text-center pt-6 border-t border-[#2A2A2A]">
          <p className="text-sm text-gray-400 font-medium">
            Already have an account?{' '}
            <a href="/login" className="text-[#FF8C00] hover:text-white transition-colors uppercase tracking-widest text-xs font-bold ml-1">
              Login here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
