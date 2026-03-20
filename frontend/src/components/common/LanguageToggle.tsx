import { useLanguage } from '../../hooks/useLanguage';

interface LanguageToggleProps {
  variant?: 'button' | 'dropdown';
  className?: string;
}

const LanguageToggle = ({ variant = 'button', className = '' }: LanguageToggleProps) => {
  const { language, changeLanguage } = useLanguage();

  if (variant === 'button') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <button
          onClick={() => changeLanguage('en')}
          className={`
            px-3 py-1 rounded-lg font-medium transition-colors
            ${language === 'en' 
              ? 'bg-primary text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }
          `}
          aria-label="Switch to English"
        >
          EN
        </button>
        <button
          onClick={() => changeLanguage('fr')}
          className={`
            px-3 py-1 rounded-lg font-medium transition-colors
            ${language === 'fr' 
              ? 'bg-primary text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }
          `}
          aria-label="Passer au français"
        >
          FR
        </button>
      </div>
    );
  }

  // Dropdown variant for mobile
  return (
    <div className={className}>
      <label htmlFor="language-select" className="sr-only">
        Select Language
      </label>
      <select
        id="language-select"
        value={language}
        onChange={(e) => changeLanguage(e.target.value as 'en' | 'fr')}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="en">English</option>
        <option value="fr">Français</option>
      </select>
    </div>
  );
};

export default LanguageToggle;
