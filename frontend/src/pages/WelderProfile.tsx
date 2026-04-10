import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import api from '../services/api';
import { reviewService } from '../services/reviewService';
import Footer from '../components/common/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMapMarkerAlt, faStar, faBriefcase, 
  faClock, faShieldAlt, faCar, faCalendarCheck,
  faEnvelope
} from '@fortawesome/free-solid-svg-icons';

interface WelderDetails {
  id: number;
  user_id: number;
  business_name: string | null;
  bio: string | null;
  years_of_experience: number | null;
  hourly_rate: number | null;
  city: string | null;
  province: string | null;
  country: string | null;
  is_mobile: number;
  is_verified: number;
  average_rating: number;
  total_reviews: number;
  total_projects_completed: number;
  first_name: string;
  last_name: string;
  email: string;
  profile_image: string | null;
  specializations: string[];
}

const WelderProfile = () => {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const { id } = useParams<{ id: string }>();
  const [welder, setWelder] = useState<WelderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [submittingRating, setSubmittingRating] = useState(false);
  const [ratingMsg, setRatingMsg] = useState('');
  const [ratingError, setRatingError] = useState('');

  const handleRate = async () => {
    if (rating === 0 || !welder) return;
    setSubmittingRating(true);
    setRatingMsg('');
    setRatingError('');
    try {
      await reviewService.postRating(welder.id, rating);
      setRatingMsg(t('welder_profile.ratingSuccess'));
      
      // Refresh welder data to show new rating
      const response = await api.get(`/welders/${welder.id}`);
      setWelder(response.data.data.welder);
      
      setRating(0); // Reset after success
    } catch (err: any) {
      setRatingError(err.response?.data?.message || t('welder_profile.ratingFailed'));
    } finally {
      setSubmittingRating(false);
    }
  };

  useEffect(() => {
    const fetchWelder = async () => {
      try {
        const response = await api.get(`/welders/${id}`);
        setWelder(response.data.data.welder);
      } catch (err) {
        console.error(err);
        setError(t('welder_profile.notFoundErr'));
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchWelder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#FF8C00] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[#FF8C00] font-bold uppercase tracking-widest text-sm">{t('welder_profile.loading')}</p>
      </div>
    );
  }

  if (error || !welder) {
    return (
      <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-2">{t('welder_profile.notFoundTitle')}</h2>
        <p className="text-gray-400 mb-6">{error || t('welder_profile.notFoundDesc')}</p>
        <Link to="/marketplace" className="text-[#FF8C00] hover:text-white uppercase font-bold tracking-widest">
          {t('welder_profile.backMarketplace')}
        </Link>
      </div>
    );
  }

  const name = `${welder.first_name} ${welder.last_name}`.toUpperCase();
  const displayName = welder.business_name || name;
  const location = [welder.city, welder.province].filter(Boolean).join(', ');

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col font-sans relative overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF8C00]/5 rounded-full blur-[100px] pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      
      {/* Header Profile Section */}
      <div className="bg-[#0D0D0D] border-b border-[#1E1E1E]">
        <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            
            {/* Image Box */}
            <div className="w-full md:w-64 h-64 flex-shrink-0 rounded-2xl overflow-hidden bg-[#1A1A1A] border-2 border-[#2A2A2A] relative group shadow-2xl shadow-black/50">
              {welder.profile_image ? (
                <img 
                  src={welder.profile_image} 
                  alt={displayName} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-[#333]">
                  <FontAwesomeIcon icon={faBriefcase} className="text-6xl mb-2" />
                </div>
              )}
            </div>

            {/* Profile Intro Core */}
            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                {welder.is_verified === 1 && (
                  <span className="bg-[#FF8C00] text-black text-[10px] font-black px-2.5 py-1 rounded-sm tracking-widest uppercase flex items-center gap-1">
                    <FontAwesomeIcon icon={faShieldAlt} /> {t('welder_profile.verifiedExpert')}
                  </span>
                )}
                {welder.is_mobile === 1 && (
                  <span className="bg-[#1A1A1A] border border-[#333] text-gray-300 text-[10px] font-bold px-2.5 py-1 rounded-sm tracking-widest uppercase flex items-center gap-1">
                    <FontAwesomeIcon icon={faCar} /> {t('welder_profile.mobileServices')}
                  </span>
                )}
              </div>
              
              <div>
                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wide text-white leading-tight">
                  {displayName}
                </h1>
                {welder.business_name && (
                  <p className="text-[#FF8C00] font-bold uppercase tracking-widest text-sm mt-1">{name}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-6 mt-4 text-gray-400 text-sm font-medium">
                {location && (
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-[#FF8C00]" /> {location}
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faStar} className="text-[#FF8C00]" /> 
                  <span className="text-white font-bold">{welder.average_rating ? Number(welder.average_rating).toFixed(1) : '5.0'}</span> 
                  ({welder.total_reviews} {t('welder_profile.reviews')})
                </div>
              </div>
            </div>

            {/* Action Box */}
            <div className="w-full md:w-auto flex flex-col gap-4 bg-[#151515] p-6 rounded-xl border border-[#2A2A2A] shadow-lg">
              <div className="text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{t('welder_profile.standardRate')}</p>
                <div className="text-3xl font-black text-[#FF8C00]">
                  ${welder.hourly_rate || 0}<span className="text-sm text-gray-400 font-medium">{t('welder_profile.hr')}</span>
                </div>
              </div>
              <hr className="border-[#2A2A2A] my-1" />
              <button 
                onClick={() => alert(t('welder_profile.msgComingSoon'))}
                className="w-full bg-white hover:bg-[#FF8C00] text-black transition-colors font-black uppercase tracking-widest text-sm px-8 py-3.5 rounded-lg flex items-center gap-2 justify-center"
              >
                <FontAwesomeIcon icon={faEnvelope} /> {t('welder_profile.contactWelder')}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-8 w-full flex-1">
        
        {/* Left Column (Bio & Specs) */}
        <div className="flex-1 space-y-8">
          <section className="bg-[#151515] rounded-2xl p-8 border border-[#2A2A2A]">
            <h3 className="text-lg font-bold uppercase tracking-widest text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#FF8C00]"></span> {t('welder_profile.aboutExpert')}
            </h3>
            <p className="text-gray-400 leading-relaxed whitespace-pre-line text-sm">
              {welder.bio || t('welder_profile.noBio')}
            </p>
          </section>

          <section className="bg-[#151515] rounded-2xl p-8 border border-[#2A2A2A]">
            <h3 className="text-lg font-bold uppercase tracking-widest text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#FF8C00]"></span> {t('welder_profile.specializations')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {welder.specializations && welder.specializations.length > 0 ? (
                welder.specializations.map((spec, i) => (
                  <span key={i} className="bg-[#1A1A1A] border border-[#333] text-gray-300 text-xs px-3 py-1.5 rounded-md font-medium uppercase tracking-wide">
                    {spec}
                  </span>
                ))
              ) : (
                <p className="text-gray-500 text-sm">{t('welder_profile.noSpecs')}</p>
              )}
            </div>
          </section>
        </div>

        {/* Right Column (Metrics & Summary) */}
        <div className="w-full md:w-80 space-y-6">
          <div className="bg-[#151515] rounded-2xl p-6 border border-[#2A2A2A]">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 border-b border-[#2A2A2A] pb-3">
              {t('welder_profile.experienceMetrics')}
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FF8C00]/10 flex items-center justify-center text-[#FF8C00] flex-shrink-0">
                  <FontAwesomeIcon icon={faClock} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg leading-tight">{welder.years_of_experience || 0} {t('welder_profile.years')}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-wider mt-0.5">{t('welder_profile.industryExp')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FF8C00]/10 flex items-center justify-center text-[#FF8C00] flex-shrink-0">
                  <FontAwesomeIcon icon={faCalendarCheck} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg leading-tight">{welder.total_projects_completed || 0} {t('welder_profile.projects')}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-wider mt-0.5">{t('welder_profile.successDelivered')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Rating Section */}
          {isAuthenticated && user?.id !== welder.user_id && (
            <div className="bg-[#151515] rounded-2xl p-6 border border-[#2A2A2A]">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] mb-4 border-b border-[#2A2A2A] pb-3">
                {t('welder_profile.rateExpert')}
              </h3>
              
              {ratingMsg && <p className="text-green-500 text-xs mb-3">{ratingMsg}</p>}
              {ratingError && <p className="text-red-500 text-xs mb-3">{ratingError}</p>}
              
              <div className="flex justify-center gap-2 mb-6 mt-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button 
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    onMouseEnter={() => setHoveredStar(s)}
                    onMouseLeave={() => setHoveredStar(0)}
                    className="transition-transform hover:scale-110 focus:outline-none"
                  >
                    <svg className={`w-8 h-8 ${s <= (hoveredStar || rating) ? 'text-[#FF8C00]' : 'text-[#333]'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </button>
                ))}
              </div>
              
              <button
                onClick={handleRate}
                disabled={rating === 0 || submittingRating}
                className="w-full bg-[#1A1A1A] hover:bg-[#FF8C00] text-gray-300 hover:text-black disabled:opacity-50 disabled:hover:bg-[#1A1A1A] disabled:hover:text-gray-300 transition-colors font-bold uppercase tracking-widest text-xs py-3.5 rounded-lg border border-[#2A2A2A] hover:border-[#FF8C00]"
              >
                {submittingRating ? '...' : t('welder_profile.submitRating')}
              </button>
            </div>
          )}

        </div>

      </div>

      <Footer />
    </div>
  );
};

export default WelderProfile;
