import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from '../components/common/Footer';
import api from '../services/api';

// ─── Types ────────────────────────────────────────────────────────────────────
interface WelderCard {
  id: number;
  first_name: string;
  last_name: string;
  business_name: string | null;
  bio: string | null;
  city: string | null;
  province: string | null;
  country: string | null;
  years_of_experience: number | null;
  hourly_rate: number | null;
  average_rating: number;
  total_reviews: number;
  total_projects_completed: number;
  is_verified: boolean;
  is_mobile: boolean;
  profile_image: string | null;
  specializations: string[];
}

// ─── Static mock data (shown when no DB profiles exist yet) ───────────────────
const MOCK_WELDERS: WelderCard[] = [
  {
    id: 1, first_name: 'Marcus', last_name: 'Steel',
    business_name: 'SteelCraft Pro', bio: 'Specialist in TIG and structural welding with 15+ years of precision fabrication experience on industrial and residential projects.',
    city: 'Douala', province: 'Littoral', country: 'Cameroon',
    years_of_experience: 15, hourly_rate: 45, average_rating: 4.9,
    total_reviews: 127, total_projects_completed: 203, is_verified: true, is_mobile: true,
    profile_image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&q=80',
    specializations: ['TIG Welding', 'Structural Welding', 'Stainless Steel'],
  },
  {
    id: 2, first_name: 'Jean-Pierre', last_name: 'Forge',
    business_name: 'Forge & Fabricate', bio: 'MIG welding expert for automotive and custom metal fabrication. Mobile service available across Greater Yaoundé.',
    city: 'Yaoundé', province: 'Centre', country: 'Cameroon',
    years_of_experience: 9, hourly_rate: 30, average_rating: 4.7,
    total_reviews: 89, total_projects_completed: 145, is_verified: true, is_mobile: true,
    profile_image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&q=80',
    specializations: ['MIG Welding', 'Automotive Welding', 'Aluminum Welding'],
  },
  {
    id: 3, first_name: 'David', last_name: 'Arc',
    business_name: null, bio: 'Pipe welding specialist for oil & gas installations. Certified AWS D1.1 structural welder with a flawless safety record.',
    city: 'Limbe', province: 'South West', country: 'Cameroon',
    years_of_experience: 12, hourly_rate: 55, average_rating: 5.0,
    total_reviews: 43, total_projects_completed: 68, is_verified: true, is_mobile: false,
    profile_image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80',
    specializations: ['Pipe Welding', 'Stick Welding', 'Structural Welding'],
  },
  {
    id: 4, first_name: 'Sophie', last_name: 'Métaux',
    business_name: 'Atelier Métaux d\'Art', bio: 'Artistic metalwork and custom decorative fabrication. Specialising in wrought iron, gates, railings and bespoke sculptures.',
    city: 'Bafoussam', province: 'West', country: 'Cameroon',
    years_of_experience: 7, hourly_rate: 38, average_rating: 4.8,
    total_reviews: 61, total_projects_completed: 94, is_verified: false, is_mobile: false,
    profile_image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&q=80',
    specializations: ['Artistic Welding', 'MIG Welding', 'Aluminum Welding'],
  },
  {
    id: 5, first_name: 'Emmanuel', last_name: 'Weld',
    business_name: 'E-Weld Solutions', bio: 'Industrial MIG/MAG welding for heavy equipment and construction. Rapid turnaround with on-site service across Cameroon.',
    city: 'Douala', province: 'Littoral', country: 'Cameroon',
    years_of_experience: 11, hourly_rate: 40, average_rating: 4.6,
    total_reviews: 75, total_projects_completed: 130, is_verified: true, is_mobile: true,
    profile_image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=400&q=80',
    specializations: ['MIG Welding', 'Flux-Cored Welding', 'Structural Welding'],
  },
  {
    id: 6, first_name: 'Nkemdirim', last_name: 'Ironcraft',
    business_name: 'Ironcraft Studio', bio: 'Stainless steel fabrication for commercial kitchens, handrails, and medical equipment. Precision finishes a specialty.',
    city: 'Yaoundé', province: 'Centre', country: 'Cameroon',
    years_of_experience: 14, hourly_rate: 50, average_rating: 4.8,
    total_reviews: 55, total_projects_completed: 88, is_verified: true, is_mobile: false,
    profile_image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
    specializations: ['Stainless Steel Welding', 'TIG Welding', 'Aluminum Welding'],
  },
];

const ALL_SPECIALIZATIONS = [
  'TIG Welding', 'MIG Welding', 'Stick Welding', 'Flux-Cored Welding',
  'Aluminum Welding', 'Stainless Steel Welding', 'Pipe Welding',
  'Structural Welding', 'Automotive Welding', 'Artistic Welding',
];

const getSortOptions = (t: any) => [
  { value: 'rating', label: t('marketplace.highestRated') },
  { value: 'reviews', label: t('marketplace.mostReviewed') },
  { value: 'rate_asc', label: t('marketplace.rateAsc') },
  { value: 'rate_desc', label: t('marketplace.rateDesc') },
  { value: 'experience', label: t('marketplace.mostExperienced') },
];

// ─── Star Rating ───────────────────────────────────────────────────────────────
const Stars = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-[#FF8C00]' : 'text-[#333]'}`}
        fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

// ─── Welder Card ──────────────────────────────────────────────────────────────
const WelderCardComponent = ({ welder }: { welder: WelderCard }) => {
  const { t } = useTranslation();
  const name = `${welder.first_name} ${welder.last_name}`.toUpperCase();
  const displayName = welder.business_name || name;
  const location = [welder.city, welder.province].filter(Boolean).join(', ');

  return (
    <div className="bg-[#151515] border border-[#1E1E1E] rounded-xl overflow-hidden hover:border-[#FF8C00]/40 transition-all duration-300 group flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden flex-shrink-0">
        {welder.profile_image ? (
          <img
            src={welder.profile_image}
            alt={displayName}
            className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          />
        ) : (
          <div className="w-full h-full bg-[#1A1A1A] flex items-center justify-center">
            <svg className="w-20 h-20 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        )}
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {welder.is_verified && (
            <span className="flex items-center gap-1 bg-[#FF8C00] text-black text-[10px] font-black px-2.5 py-1 rounded-sm tracking-widest uppercase">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              {t('marketplace.verified')}
            </span>
          )}
          {welder.is_mobile && (
            <span className="bg-[#1A1A1A]/90 border border-[#333] text-gray-300 text-[10px] font-bold px-2.5 py-1 rounded-sm tracking-widest uppercase">
              {t('marketplace.mobile')}
            </span>
          )}
        </div>
        {/* Rate badge */}
        {welder.hourly_rate && (
          <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm border border-[#FF8C00]/30 text-[#FF8C00] font-black text-sm px-3 py-1.5 rounded-md">
            ${welder.hourly_rate}/hr
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <h3 className="text-white font-bold uppercase tracking-wide text-sm group-hover:text-[#FF8C00] transition-colors leading-tight">
            {displayName}
          </h3>
          {welder.business_name && (
            <p className="text-gray-500 text-xs mt-0.5 uppercase tracking-wider">{name}</p>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <Stars rating={Number(welder.average_rating || 5)} />
          <span className="text-[#FF8C00] font-bold text-xs">{welder.average_rating ? Number(welder.average_rating).toFixed(1) : '5.0'}</span>
          <span className="text-gray-600 text-xs">({welder.total_reviews || 0} {t('marketplace.reviews')})</span>
        </div>

        {/* Meta info */}
        <div className="space-y-1.5 mb-4">
          {location && (
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <svg className="w-3.5 h-3.5 text-[#FF8C00] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {location}
            </div>
          )}
          {welder.years_of_experience && (
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <svg className="w-3.5 h-3.5 text-[#FF8C00] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {welder.years_of_experience} {t('marketplace.yrsExperience')} · {welder.total_projects_completed} {t('marketplace.projects')}
            </div>
          )}
        </div>

        {/* Specializations */}
        {welder.specializations && welder.specializations.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {welder.specializations.slice(0, 3).map((s) => (
              <span key={s} className="bg-[#1A1A1A] border border-[#2A2A2A] text-gray-400 text-[10px] px-2 py-0.5 rounded-sm font-medium uppercase tracking-wide">
                {s}
              </span>
            ))}
            {welder.specializations.length > 3 && (
              <span className="bg-[#1A1A1A] border border-[#2A2A2A] text-[#FF8C00] text-[10px] px-2 py-0.5 rounded-sm font-medium">
                +{welder.specializations.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Bio */}
        {welder.bio && (
          <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-4 flex-1">
            {welder.bio}
          </p>
        )}

        {/* CTA */}
        <div className="mt-auto pt-4 border-t border-[#1E1E1E]">
          <Link
            to={`/welder/${welder.id}`}
            className="flex items-center justify-between w-full text-[#FF8C00] hover:text-white text-xs font-bold uppercase tracking-widest group/btn transition-colors"
          >
            <span>{t('marketplace.viewProfile')}</span>
            <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

// ─── Marketplace Page ─────────────────────────────────────────────────────────
const Marketplace = () => {
  const { t } = useTranslation();
  const [welders, setWelders] = useState<WelderCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [usingMock, setUsingMock] = useState(false);

  // Filters
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [maxRate, setMaxRate] = useState('');
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [showMobileOnly, setShowMobileOnly] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchWelders = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (maxRate) params.set('max_rate', maxRate);

      const res = await api.get(`/welders?${params.toString()}`);
      const data = res.data?.data?.welders ?? [];

      if (data.length > 0) {
        setWelders(data);
        setUsingMock(false);
      } else {
        setWelders(MOCK_WELDERS);
        setUsingMock(true);
      }
    } catch {
      setWelders(MOCK_WELDERS);
      setUsingMock(true);
    } finally {
      setIsLoading(false);
    }
  }, [search, maxRate]);

  useEffect(() => { fetchWelders(); }, [fetchWelders]);

  // Client-side filters & sort
  const displayed = welders
    .filter((w) => {
      if (showVerifiedOnly && !w.is_verified) return false;
      if (showMobileOnly && !w.is_mobile) return false;
      if (selectedSpec && !(w.specializations || []).includes(selectedSpec)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.average_rating - a.average_rating;
      if (sortBy === 'reviews') return b.total_reviews - a.total_reviews;
      if (sortBy === 'rate_asc') return (a.hourly_rate ?? 0) - (b.hourly_rate ?? 0);
      if (sortBy === 'rate_desc') return (b.hourly_rate ?? 0) - (a.hourly_rate ?? 0);
      if (sortBy === 'experience') return (b.years_of_experience ?? 0) - (a.years_of_experience ?? 0);
      return 0;
    });

  const handleSearch = () => setSearch(searchInput);

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans flex flex-col">

      {/* ── Hero Banner ──────────────────────────────────────────────────── */}
      <div className="relative bg-[#0D0D0D] border-b border-[#1E1E1E] overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF8C00]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#FF8C00]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 relative z-10">
          <p className="text-[#FF8C00] text-xs font-bold tracking-[0.3em] uppercase mb-3">{t('marketplace.titleBadge')}</p>
          <h1 className="text-4xl md:text-5xl font-black uppercase leading-tight mb-4">
            {t('marketplace.titlePart1')}<br />
            <span className="text-[#FF8C00]">{t('marketplace.titlePart2')}</span>
          </h1>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed mb-8">
            {t('marketplace.description')}
          </p>

          {/* Search bar */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="marketplace-search"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder={t('marketplace.searchPlaceholder')}
                className="w-full bg-[#1A1A1A] border border-[#2A2A2A] text-white placeholder-gray-600 pl-11 pr-4 py-3.5 rounded-lg focus:outline-none focus:border-[#FF8C00] transition-colors text-sm"
              />
            </div>
            <button
              id="marketplace-search-btn"
              onClick={handleSearch}
              className="bg-[#FF8C00] hover:bg-[#E67E00] text-black font-black uppercase tracking-widest text-sm px-8 py-3.5 rounded-lg transition-colors flex-shrink-0"
            >
              {t('marketplace.searchBtn')}
            </button>
          </div>

          {/* Quick specialty pills */}
          <div className="flex flex-wrap gap-2 mt-5">
            {['TIG Welding', 'MIG Welding', 'Pipe Welding', 'Structural Welding', 'Automotive Welding'].map((sp) => (
              <button
                key={sp}
                onClick={() => setSelectedSpec(selectedSpec === sp ? '' : sp)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  selectedSpec === sp
                    ? 'bg-[#FF8C00] text-black'
                    : 'bg-[#1A1A1A] border border-[#2A2A2A] text-gray-400 hover:border-[#FF8C00]/40 hover:text-white'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 py-10">
        <div className="flex gap-8">

          {/* ── Sidebar ─────────────────────────────────────────────────── */}
          <aside className={`flex-shrink-0 w-64 space-y-6 ${sidebarOpen ? 'block' : 'hidden'} lg:block`}>

            {/* Filters header */}
            <div className="flex items-center justify-between">
              <h2 className="text-white font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                <svg className="w-4 h-4 text-[#FF8C00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                {t('marketplace.filters')}
              </h2>
              <button
                onClick={() => {
                  setSelectedSpec(''); setShowVerifiedOnly(false);
                  setShowMobileOnly(false); setMaxRate(''); setSearch(''); setSearchInput('');
                }}
                className="text-gray-600 hover:text-[#FF8C00] text-xs transition-colors"
              >
                {t('marketplace.resetAll')}
              </button>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2">{t('marketplace.sortBy')}</label>
              <select
                id="marketplace-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-[#2A2A2A] text-white text-sm px-3 py-2.5 rounded-lg focus:outline-none focus:border-[#FF8C00] transition-colors"
              >
                {getSortOptions(t).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {/* Max hourly rate */}
            <div>
              <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2">
                {t('marketplace.maxRate')}: {maxRate ? `$${maxRate}/hr` : t('marketplace.any')}
              </label>
              <input
                type="range" min="10" max="200" step="5"
                value={maxRate || 200}
                onChange={(e) => setMaxRate(e.target.value === '200' ? '' : e.target.value)}
                className="w-full accent-[#FF8C00] bg-[#1A1A1A] rounded-lg h-1.5"
              />
              <div className="flex justify-between text-gray-600 text-xs mt-1">
                <span>$10</span><span>$200+</span>
              </div>
            </div>

            {/* Specialization */}
            <div>
              <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2">{t('marketplace.specialization')}</label>
              <div className="space-y-1.5">
                {ALL_SPECIALIZATIONS.map((sp) => (
                  <button
                    key={sp}
                    onClick={() => setSelectedSpec(selectedSpec === sp ? '' : sp)}
                    className={`w-full text-left px-3 py-2 rounded-md text-xs transition-all ${
                      selectedSpec === sp
                        ? 'bg-[#FF8C00]/15 border border-[#FF8C00]/40 text-[#FF8C00]'
                        : 'bg-[#1A1A1A] border border-transparent hover:border-[#2A2A2A] text-gray-400 hover:text-white'
                    }`}
                  >
                    {sp}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-gray-400 text-sm group-hover:text-white transition-colors">{t('marketplace.verifiedOnly')}</span>
                <button
                  id="filter-verified"
                  onClick={() => setShowVerifiedOnly(!showVerifiedOnly)}
                  className={`relative w-10 h-5 rounded-full transition-colors ${showVerifiedOnly ? 'bg-[#FF8C00]' : 'bg-[#2A2A2A]'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${showVerifiedOnly ? 'translate-x-5' : ''}`} />
                </button>
              </label>
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-gray-400 text-sm group-hover:text-white transition-colors">{t('marketplace.mobileService')}</span>
                <button
                  id="filter-mobile"
                  onClick={() => setShowMobileOnly(!showMobileOnly)}
                  className={`relative w-10 h-5 rounded-full transition-colors ${showMobileOnly ? 'bg-[#FF8C00]' : 'bg-[#2A2A2A]'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${showMobileOnly ? 'translate-x-5' : ''}`} />
                </button>
              </label>
            </div>

          </aside>

          {/* ── Results ──────────────────────────────────────────────────── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div className="flex items-center gap-3">
                {/* Mobile filter toggle */}
                <button
                  className="lg:hidden flex items-center gap-2 bg-[#1A1A1A] border border-[#2A2A2A] text-gray-400 text-sm px-3 py-2 rounded-lg hover:text-white hover:border-[#FF8C00]/40 transition-colors"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                </button>

                <p className="text-gray-400 text-sm">
                  <span className="text-white font-bold">{displayed.length}</span> {t('marketplace.weldersFound')}
                  {usingMock && <span className="ml-2 text-gray-600 text-xs">{t('marketplace.demoData')}</span>}
                </p>
              </div>

              {/* Active filter chips */}
              <div className="flex flex-wrap gap-2">
                {search && (
                  <span className="flex items-center gap-1 bg-[#FF8C00]/10 border border-[#FF8C00]/30 text-[#FF8C00] text-xs px-2.5 py-1 rounded-full">
                    "{search}"
                    <button onClick={() => { setSearch(''); setSearchInput(''); }}>✕</button>
                  </span>
                )}
                {selectedSpec && (
                  <span className="flex items-center gap-1 bg-[#FF8C00]/10 border border-[#FF8C00]/30 text-[#FF8C00] text-xs px-2.5 py-1 rounded-full">
                    {selectedSpec}
                    <button onClick={() => setSelectedSpec('')}>✕</button>
                  </span>
                )}
                {maxRate && (
                  <span className="flex items-center gap-1 bg-[#FF8C00]/10 border border-[#FF8C00]/30 text-[#FF8C00] text-xs px-2.5 py-1 rounded-full">
                    ≤ ${maxRate}/hr
                    <button onClick={() => setMaxRate('')}>✕</button>
                  </span>
                )}
              </div>
            </div>

            {/* Loading */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-[#151515] border border-[#1E1E1E] rounded-xl overflow-hidden animate-pulse">
                    <div className="h-52 bg-[#1E1E1E]" />
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-[#1E1E1E] rounded w-2/3" />
                      <div className="h-3 bg-[#1E1E1E] rounded w-1/3" />
                      <div className="h-3 bg-[#1E1E1E] rounded w-full" />
                      <div className="h-3 bg-[#1E1E1E] rounded w-4/5" />
                    </div>
                  </div>
                ))}
              </div>
            ) : displayed.length === 0 ? (
              /* Empty state */
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-20 h-20 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{t('marketplace.noWelders')}</h3>
                <p className="text-gray-500 text-sm max-w-xs">{t('marketplace.noWeldersDesc')}</p>
                <button
                  onClick={() => { setSelectedSpec(''); setShowVerifiedOnly(false); setShowMobileOnly(false); setMaxRate(''); setSearch(''); setSearchInput(''); }}
                  className="mt-6 bg-[#FF8C00] text-black font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-[#E67E00] transition-colors"
                >
                  {t('marketplace.clearAllFilters')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {displayed.map((w) => <WelderCardComponent key={w.id} welder={w} />)}
              </div>
            )}

            {/* CTA banner */}
            {!isLoading && (
              <div className="mt-16 bg-[#0D0D0D] border border-[#1E1E1E] border-l-4 border-l-[#FF8C00] rounded-lg p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-64 h-64 bg-[#FF8C00]/5 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10">
                  <h3 className="text-white font-black text-xl uppercase mb-2">{t('marketplace.welderCTA')}</h3>
                  <p className="text-gray-400 text-sm max-w-md">{t('marketplace.welderCTADesc')}</p>
                </div>
                <Link
                  to="/register"
                  className="relative z-10 flex-shrink-0 bg-[#FF8C00] hover:bg-white text-black font-black uppercase tracking-widest text-sm px-8 py-3.5 rounded-lg transition-all duration-300"
                >
                  {t('marketplace.joinAsWelder')}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Marketplace;
