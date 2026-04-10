import { useState, useEffect, useRef } from 'react';
import { portfolioService, PortfolioItem } from '../services/portfolioService';
import { useTranslation } from 'react-i18next';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faImage, faLink, faSpinner } from '@fortawesome/free-solid-svg-icons';

const Portfolio = () => {
  const { t } = useTranslation();
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [useFile, setUseFile] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchItems = async () => {
    try {
      const data = await portfolioService.getPortfolioItems();
      setItems(data);
    } catch (err) {
      console.error('Failed to load portfolio items', err);
      setError(t('portfolio_page.loadError'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    if (!title || !description) {
      setError(t('portfolio_page.reqTitleDesc'));
      setSaving(false);
      return;
    }

    if (useFile && !imageFile) {
      setError(t('portfolio_page.reqImageFile'));
      setSaving(false);
      return;
    }

    if (!useFile && !imageUrl) {
      setError(t('portfolio_page.reqImageUrl'));
      setSaving(false);
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    
    if (useFile && imageFile) {
      formData.append('image_file', imageFile);
    } else {
      formData.append('image_url', imageUrl);
    }

    try {
      await portfolioService.postPortfolioItem(formData);
      setMessage(t('portfolio_page.postSuccess'));
      
      // Reset form
      setTitle('');
      setDescription('');
      setImageUrl('');
      setImageFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      
      // Refresh items
      await fetchItems();
      
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || t('portfolio_page.postError'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-[#FF8C00]">
        <FontAwesomeIcon icon={faSpinner} spin className="text-4xl mb-4" />
        <p className="text-sm font-bold uppercase tracking-widest">{t('portfolio_page.loading')}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] font-sans pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-10 space-y-8 animate-fade-in relative">
        
        <div className="mb-8">
        <p className="text-[#FF8C00] text-xs uppercase tracking-widest font-semibold mb-1">{t('portfolio_page.management')}</p>
        <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight text-white mb-2">
          {t('portfolio_page.yourProjects')}
        </h1>
        <p className="text-gray-400 text-sm">{t('portfolio_page.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-1">
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden shadow-xl sticky top-8">
            <div className="bg-[#151515] px-6 py-4 border-b border-[#2A2A2A] flex items-center gap-3">
              <FontAwesomeIcon icon={faPlus} className="text-[#FF8C00]" />
              <h2 className="text-lg font-bold uppercase tracking-wide text-white">{t('portfolio_page.postProject')}</h2>
            </div>
            
            <form onSubmit={handlePost} className="p-6 space-y-5">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/50 text-red-500 text-xs rounded font-medium">
                  {error}
                </div>
              )}
              {message && (
                <div className="p-3 bg-green-500/10 border border-green-500/50 text-green-400 text-xs rounded font-medium">
                  {message}
                </div>
              )}

              <Input
                id="title"
                name="title"
                label={t('portfolio_page.projectTitle')}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  {t('portfolio_page.description')}
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 bg-[#111] border border-[#333] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#FF8C00] transition-all text-sm"
                  required
                />
              </div>

              {/* Image Input Toggle */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {t('portfolio_page.projectImage')}
                </label>
                <div className="flex bg-[#111] border border-[#333] rounded-lg p-1 mb-3">
                  <button
                    type="button"
                    onClick={() => setUseFile(true)}
                    className={`flex-1 text-xs font-bold uppercase tracking-wide py-1.5 rounded-md transition-colors ${useFile ? 'bg-[#333] text-white' : 'text-gray-500 hover:text-white'}`}
                  >
                    <FontAwesomeIcon icon={faImage} className="mr-2" /> {t('portfolio_page.upload')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUseFile(false)}
                    className={`flex-1 text-xs font-bold uppercase tracking-wide py-1.5 rounded-md transition-colors ${!useFile ? 'bg-[#333] text-white' : 'text-gray-500 hover:text-white'}`}
                  >
                    <FontAwesomeIcon icon={faLink} className="mr-2" /> {t('portfolio_page.urlLink')}
                  </button>
                </div>

                {useFile ? (
                  <div className="border-2 border-dashed border-[#333] rounded-lg p-4 text-center hover:border-[#FF8C00]/50 transition-colors">
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                      <FontAwesomeIcon icon={faImage} className="text-2xl text-gray-400 mb-2" />
                      <span className="text-[#FF8C00] font-bold text-sm uppercase tracking-wide hover:underline">
                        {t('portfolio_page.selectFile')}
                      </span>
                      {imageFile && <span className="text-gray-400 text-xs mt-2 truncate w-full px-4">{imageFile.name}</span>}
                    </label>
                  </div>
                ) : (
                  <Input
                    id="image_url"
                    name="image_url"
                    placeholder="https://..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="bg-[#111] border-[#333] text-white focus:ring-[#FF8C00]"
                  />
                )}
              </div>

              <Button
                type="submit"
                isLoading={saving}
                className="w-full bg-[#FF8C00] text-black font-black uppercase tracking-widest text-sm py-3 mt-4 hover:bg-white transition-colors"
              >
                {t('portfolio_page.postProject')}
              </Button>
            </form>
          </div>
        </div>

        {/* Right Column: Grid */}
        <div className="lg:col-span-2">
          {items.length === 0 ? (
            <div className="bg-[#1A1A1A]/50 border border-[#2A2A2A] border-dashed rounded-xl p-12 text-center">
              <FontAwesomeIcon icon={faImage} className="text-4xl text-[#333] mb-4" />
              <h3 className="text-white font-bold text-lg mb-1">{t('portfolio_page.noProjects')}</h3>
              <p className="text-gray-500 text-sm">{t('portfolio_page.noProjectsDesc')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item) => (
                <div key={item.id} className="bg-[#151515] border border-[#2A2A2A] rounded-xl overflow-hidden group">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={item.image_url.startsWith('http') ? item.image_url : `http://localhost:8000${item.image_url}`} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-3 right-3 text-xs text-gray-300 bg-black/60 px-2 py-1 rounded">
                       {new Date(item.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-bold uppercase tracking-wide text-sm mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
      </div>
    </div>
  );
};

export default Portfolio;
