import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from '../components/common/Footer';

const Home = () => {
  const { t, i18n } = useTranslation();
  const categories = [t('home.allWelders'), t('home.tigWelders'), t('home.migWelders'), t('home.fabricators')];
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  useEffect(() => {
    setActiveCategory(t('home.allWelders'));
  }, [i18n.language, t]);

  const welders = [
    {
      id: 1,
      name: 'JOHNATHAN DOE',
      badge: t('home.topRated'),
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      location: 'New York, NY',
      experience: `10 ${t('home.yearsExp')}`,
      rate: '$45/hr'
    },
    {
      id: 2,
      name: 'MICHAEL SMITH',
      badge: t('home.expert'),
      image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      location: 'Chicago, IL',
      experience: `8 ${t('home.yearsExp')}`,
      rate: '$35/hr'
    },
    {
      id: 3,
      name: 'DAVID JOHNSON',
      badge: t('home.pro'),
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      location: 'Houston, TX',
      experience: `12 ${t('home.yearsExp')}`,
      rate: '$50/hr'
    }
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans flex flex-col">
      <div className="flex-1 p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div>
            <p className="text-[#FF8C00] font-semibold text-sm tracking-wider uppercase mb-2">{t('home.subtitle')}</p>
            <h1 className="text-5xl md:text-6xl font-extrabold uppercase leading-tight mb-4">
              {t('home.title_part1')} <br/>
              <span className="text-[#FF8C00]">{t('home.title_part2')}</span>
            </h1>
            <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
              {t('home.description')}
            </p>
          </div>
          
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4">
            <div className="relative group">
              <input 
                type="text" 
                placeholder={t('home.searchPlaceholder')} 
                className="bg-[#1A1A1A] text-white border border-[#333] rounded-lg py-3 px-5 pr-12 focus:outline-none focus:border-[#FF8C00] w-full lg:w-80 transition-all"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#FF8C00] rounded-md p-2 hover:bg-[#E67E00] transition-colors">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-md font-medium text-sm transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-[#FF8C00] text-white shadow-[0_0_15px_rgba(255,140,0,0.3)]' 
                  : 'bg-[#1A1A1A] text-gray-400 hover:bg-[#2A2A2A] hover:text-white border border-[#222]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Welder Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {welders.map((welder) => (
            <div key={welder.id} className="bg-[#1A1A1A] rounded-xl overflow-hidden border border-[#222] hover:border-[#FF8C00]/50 transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={welder.image} 
                  alt={welder.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100"
                />
                <div className="absolute top-4 right-4 bg-[#FF8C00] text-black text-xs font-bold px-3 py-1 rounded-sm tracking-wide">
                  {welder.badge}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 uppercase tracking-wide group-hover:text-[#FF8C00] transition-colors">
                  {welder.name}
                </h3>
                
                <div className="space-y-3 text-gray-400 text-sm">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-[#FF8C00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{welder.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-[#FF8C00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>{welder.experience}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-[#FF8C00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-[#FF8C00] font-semibold">{welder.rate}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[#222]">
                  <Link to={`/welder/${welder.id}`} className="block w-full text-center text-sm font-bold uppercase tracking-widest text-[#FF8C00] hover:text-white transition-colors">
                    {t('home.viewProfile')}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-[#151515] border-l-4 border-[#FF8C00] p-8 md:p-10 rounded-r-lg shadow-xl relative overflow-hidden">
          <div className="absolute opacity-10 right-0 top-0 w-64 h-64 bg-[#FF8C00] rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white leading-tight max-w-2xl relative z-10">
            {t('home.bannerTitlePart1')} <span className="text-[#FF8C00]">{t('home.bannerTitlePart2')}</span> {t('home.bannerTitlePart3')}
          </h2>
          <div className="mt-6 relative z-10">
            <Link to="/register" className="inline-block bg-white text-black font-bold uppercase px-8 py-3 rounded-sm hover:bg-[#FF8C00] hover:text-white transition-all duration-300">
              {t('home.joinNow')}
            </Link>
          </div>
        </div>

      </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
