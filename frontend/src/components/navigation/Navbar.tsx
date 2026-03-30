import { Link } from 'react-router-dom';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import HamburgerMenu from './HamburgerMenu';
import MegaMenu from './MegaMenu';

const Navbar = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <header className="bg-[#111] border-b border-[#222] sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FF8C00] rounded-sm flex items-center justify-center">
              <span className="text-black font-bold text-xl">PW</span>
            </div>
            <span className="text-xl font-bold text-white tracking-widest uppercase ml-2">
              Pro<span className="text-[#FF8C00]">Welders</span>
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
