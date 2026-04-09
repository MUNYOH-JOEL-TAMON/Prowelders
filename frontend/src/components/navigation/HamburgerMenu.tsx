import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import LanguageToggle from '../common/LanguageToggle';
import logo from '../../assets/logo.png';

const HamburgerMenu = () => {
  const { t } = useTranslation();
  const { user, isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = async () => {
    await logout();
    closeMenu();
  };

  // Guest navigation items
  const guestLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/marketplace', label: t('nav.marketplace') },
    { to: '/login', label: t('nav.login') },
    { to: '/register', label: t('nav.register') },
  ];

  // Client navigation items
  const clientLinks = [
    { to: '/dashboard', label: t('nav.dashboard') },
    { to: '/marketplace', label: t('nav.marketplace') },
    { to: '/my-projects', label: t('nav.myProjects') },
    { to: '/messages', label: t('nav.messages') },
    { to: '/profile', label: t('nav.profile') },
  ];

  // Welder navigation items
  const welderLinks = [
    { to: '/dashboard', label: t('nav.dashboard') },
    { to: '/browse-projects', label: t('nav.browseProjects') },
    { to: '/my-bids', label: t('nav.myBids') },
    { to: '/portfolio', label: t('nav.portfolio') },
    { to: '/messages', label: t('nav.messages') },
    { to: '/profile', label: t('nav.profile') },
  ];

  const getNavigationLinks = () => {
    if (!isAuthenticated) return guestLinks;
    if (user?.role === 'welder') return welderLinks;
    return clientLinks;
  };

  const links = getNavigationLinks();

  return (
    <div className="lg:hidden">
      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="p-2 text-gray-700 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`
          fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#1A1A1A] bg-[#0D0D0D]">
            <img src={logo} alt="ProWelders Logo" className="h-10 w-auto object-contain" />
            <button
              onClick={closeMenu}
              className="p-2 text-gray-700 hover:text-primary focus:outline-none"
              aria-label="Close menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={closeMenu}
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          <div className="border-t p-4 space-y-4">
            {/* Language Toggle */}
            <LanguageToggle variant="dropdown" />

            {/* Logout Button */}
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {t('nav.logout')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HamburgerMenu;
