import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import LanguageToggle from '../common/LanguageToggle';
import NotificationBell from './NotificationBell';

const MegaMenu = () => {
  const { t } = useTranslation();
  const { user, isAuthenticated, logout } = useAuth();

  // TODO: Fetch actual counts from API
  const unreadNotifications = 0;
  const unreadMessages = 0;

  // Guest navigation items
  const guestLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/marketplace', label: t('nav.marketplace') },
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
    <div className="hidden lg:flex items-center gap-6">
      {/* Navigation Links */}
      <nav>
        <ul className="flex items-center gap-6">
          {links.map((link) => (
            <li key={link.to} className="relative">
              <Link
                to={link.to}
                className="text-gray-300 hover:text-[#FF8C00] transition-colors font-medium flex items-center h-20 border-b-2 border-transparent hover:border-[#FF8C00]"
              >
                {link.label}
                {/* Message badge */}
                {link.to === '/messages' && unreadMessages > 0 && (
                  <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                    {unreadMessages > 99 ? '99+' : unreadMessages}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4 ml-auto">
        {/* Notification Bell (only for authenticated users) */}
        {isAuthenticated && (
          <NotificationBell unreadCount={unreadNotifications} />
        )}

        {/* Language Toggle */}
        <LanguageToggle variant="button" />

        {/* Auth Buttons */}
        {isAuthenticated ? (
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            {t('nav.logout')}
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-4 py-2 text-gray-300 hover:text-white transition-colors font-medium"
            >
              {t('nav.login')}
            </Link>
            <Link
              to="/register"
              className="px-6 py-2 bg-[#FF8C00] text-black hover:bg-white rounded-sm transition-colors font-bold uppercase tracking-wider text-sm"
            >
              {t('nav.register')}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MegaMenu;
