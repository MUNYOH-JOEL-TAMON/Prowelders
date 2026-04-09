import { Link } from 'react-router-dom';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import HamburgerMenu from './HamburgerMenu';
import MegaMenu from './MegaMenu';
import logo from '../../assets/logo.png';

const Navbar = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <header className="bg-[#111] border-b border-[#222] sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="ProWelders Logo"
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Navigation */}
          {isDesktop ? <MegaMenu /> : <HamburgerMenu />}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
