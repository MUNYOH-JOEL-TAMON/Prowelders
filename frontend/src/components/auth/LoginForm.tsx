import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Input from '../common/Input';
import Button from '../common/Button';

const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
      const user = await login(formData);
      setSuccessMessage('Login successful! Redirecting...');
      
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
        setErrors({ general: error.response?.data?.message || 'Login failed. Please try again.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto text-white">
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF8C00]/30 transition-all duration-300 shadow-2xl rounded-xl p-8">
        <h2 className="text-3xl font-extrabold uppercase tracking-wide text-center mb-6">Login to <span className="text-[#FF8C00]">ProWelders</span></h2>
        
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

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="email"
            type="email"
            label="Email Address"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            required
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
            required
            className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
          />

          <Button
            type="submit"
            variant="primary"
            className="w-full mt-2 font-bold uppercase tracking-widest bg-[#FF8C00] text-black hover:bg-white"
            isLoading={isLoading}
          >
            Login Securely
          </Button>
        </form>

        <div className="mt-6 text-center pt-6 border-t border-[#2A2A2A]">
          <p className="text-sm text-gray-400 font-medium">
            Don't have an account?{' '}
            <a href="/register" className="text-[#FF8C00] hover:text-white transition-colors uppercase tracking-widest text-xs font-bold ml-1">
              Register here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
