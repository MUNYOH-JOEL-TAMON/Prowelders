import { useState, useEffect, FormEvent } from 'react';
import { ProfileData, profileService } from '../services/profileService';
import { useTranslation } from 'react-i18next';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faBriefcase, faMapMarkerAlt, faDollarSign, faSave, faSpinner } from '@fortawesome/free-solid-svg-icons';

const Profile = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profileResponse = await profileService.getProfile();
        setData(profileResponse);
      } catch (err) {
        console.error('Failed to load profile', err);
        setError(t('profile_page.loadError'));
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!data) return;
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!data) return;
    
    setSaving(true);
    setMessage('');
    setError('');

    try {
      await profileService.updateProfile(data);
      setMessage(t('profile_page.updateSuccess'));
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || t('profile_page.updateError'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-[#FF8C00]">
        <FontAwesomeIcon icon={faSpinner} spin className="text-4xl mb-4" />
        <p className="text-sm font-bold uppercase tracking-widest text-[#FF8C00]">{t('profile_page.loading')}</p>
      </div>
    );
  }

  if (!data) {
    return <div className="text-red-500 text-center mt-10">{t('profile_page.failedLoad')}</div>;
  }

  return (
    <div className="min-h-screen bg-[#111111] font-sans pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8 pt-10 space-y-8 animate-fade-in">
        <div className="mb-8">
        <p className="text-[#FF8C00] text-xs uppercase tracking-widest font-semibold mb-1">{t('profile_page.settings')}</p>
        <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight text-white mb-2">
          {t('profile_page.yourProfile')}
        </h1>
        <p className="text-gray-400 text-sm">{t('profile_page.subtitle')}</p>
      </div>

      {message && (
         <div className="p-4 bg-green-500/10 border border-green-500/50 text-green-400 rounded-lg text-sm font-semibold">
           {message}
         </div>
      )}

      {error && (
         <div className="p-4 bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg text-sm font-semibold">
           {error}
         </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* Basic Info Module */}
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden shadow-xl">
          <div className="bg-[#151515] px-6 py-4 border-b border-[#2A2A2A] flex items-center gap-3">
            <FontAwesomeIcon icon={faUser} className="text-[#FF8C00]" />
            <h2 className="text-lg font-bold uppercase tracking-wide text-white">{t('profile_page.basicInfo')}</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              id="first_name"
              name="first_name"
              label={t('profile_page.firstName')}
              value={data.first_name || ''}
              onChange={handleChange}
              className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              required
            />
            <Input
              id="last_name"
              name="last_name"
              label={t('profile_page.lastName')}
              value={data.last_name || ''}
              onChange={handleChange}
              className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              required
            />
            <Input
              id="email"
              name="email"
              label={t('profile_page.email')}
              value={data.email || ''}
              readOnly
              className="bg-[#111] border-[#333] text-gray-400 opacity-70 cursor-not-allowed"
            />
            <Input
              id="phone"
              name="phone"
              label={t('profile_page.phone')}
              value={data.phone || ''}
              onChange={handleChange}
              className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
            />
          </div>
        </div>

        {/* Welder specific details */}
        {data.role === 'welder' && (
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden shadow-xl">
            <div className="bg-[#151515] px-6 py-4 border-b border-[#2A2A2A] flex items-center gap-3">
              <FontAwesomeIcon icon={faBriefcase} className="text-[#FF8C00]" />
              <h2 className="text-lg font-bold uppercase tracking-wide text-white">{t('profile_page.professionalDetails')}</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                id="business_name"
                name="business_name"
                label={t('profile_page.businessName')}
                value={data.business_name || ''}
                onChange={handleChange}
                className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              />
              
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  {t('profile_page.bio')}
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  value={data.bio || ''}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 bg-[#111] border border-[#333] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#FF8C00] focus:border-transparent transition-all"
                />
              </div>

              <Input
                id="years_of_experience"
                name="years_of_experience"
                type="number"
                label={t('profile_page.yearsExp')}
                value={data.years_of_experience || ''}
                onChange={handleChange}
                className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              />

              <div className="relative">
                <Input
                  id="hourly_rate"
                  name="hourly_rate"
                  type="number"
                  step="0.01"
                  label={t('profile_page.hourlyRate')}
                  value={data.hourly_rate || ''}
                  onChange={handleChange}
                  className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00] pl-10"
                />
                <FontAwesomeIcon icon={faDollarSign} className="absolute left-4 bottom-[0.8rem] text-gray-400" />
              </div>
            </div>
            
            <div className="bg-[#151515] px-6 py-4 border-y border-[#2A2A2A] flex items-center gap-3">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="text-[#FF8C00]" />
              <h2 className="text-lg font-bold uppercase tracking-wide text-white">{t('profile_page.locationArea')}</h2>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <Input
                  id="address_line1"
                  name="address_line1"
                  label={t('profile_page.address')}
                  value={data.address_line1 || ''}
                  onChange={handleChange}
                  className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
                />
              </div>
              <Input
                id="city"
                name="city"
                label={t('profile_page.city')}
                value={data.city || ''}
                onChange={handleChange}
                className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              />
              <Input
                id="province"
                name="province"
                label={t('profile_page.province')}
                value={data.province || ''}
                onChange={handleChange}
                className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              />
              <Input
                id="postal_code"
                name="postal_code"
                label={t('profile_page.postalCode')}
                value={data.postal_code || ''}
                onChange={handleChange}
                className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
              />
            </div>
          </div>
        )}

        <div className="flex justify-end gap-4 pb-12">
          <Button
            type="submit"
            isLoading={saving}
            className="flex items-center gap-2 bg-[#FF8C00] text-black hover:bg-white font-bold uppercase tracking-widest shadow-xl shadow-[#FF8C00]/20 transition-all duration-300"
          >
            <FontAwesomeIcon icon={faSave} />
            <span>{t('profile_page.saveProfile')}</span>
          </Button>
        </div>
      </form>
      </div>
    </div>
  );
};

export default Profile;
