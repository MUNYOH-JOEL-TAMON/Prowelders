import { Link } from 'react-router-dom';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import HamburgerMenu from './HamburgerMenu';
import MegaMenu from './MegaMenu';

const Navbar = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <header className="bg-white shadow-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">PW</span>
            </div>
            <span className="text-xl font-bold text-gray-900">
              Pro<span className="text-primary">Welders</span>
            </span>
          </Link>

          {/* Navigation */}
          {isDesktop ? <MegaMenu /> : <HamburgerMenu />}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
