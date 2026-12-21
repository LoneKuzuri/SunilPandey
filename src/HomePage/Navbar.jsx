import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);

  const toggleMenu = () => {
    if (!isMenuOpen) {
      
      setScrollPosition(window.pageYOffset);
    }
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    
    if (isMenuOpen) {
      document.body.classList.add('fixed', 'w-full', 'overflow-hidden');
      document.body.style.top = `-${scrollPosition}px`;
    } else {
      document.body.classList.remove('fixed', 'w-full', 'overflow-hidden');
      window.scrollTo(0, scrollPosition);
      document.body.style.top = '';
    }
  }, [isMenuOpen, scrollPosition]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="absolute left-0 top-0 z-[1000] h-[60px] w-full bg-slate-50">
      <div className="mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="relative flex h-[60px] w-full items-center justify-between">
          <Link to="/" className="bg-[linear-gradient(45deg,#06b6d4,#a855f7)] bg-clip-text text-xl font-bold text-transparent transition-transform hover:scale-[1.03] sm:text-[1.3rem]" onClick={closeMenu}>
            Suneel
          </Link>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
            <Link to="/" className="relative text-[1.1rem] font-medium text-slate-600 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-violet-600 after:transition-all hover:text-violet-600 hover:after:w-full" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/projects" className="relative text-[1.1rem] font-medium text-slate-600 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-violet-600 after:transition-all hover:text-violet-600 hover:after:w-full" onClick={closeMenu}>
              Projects
            </Link>
           <Link to="/about" className="relative text-[1.1rem] font-medium text-slate-600 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-violet-600 after:transition-all hover:text-violet-600 hover:after:w-full" onClick={closeMenu}>
              About
            </Link>
          </div>

          <Link to="/contact" aria-label="Get in touch" className="hidden items-center gap-2 rounded-full bg-violet-500 px-4 py-2 text-white shadow-lg shadow-violet-500/30 transition-all hover:-translate-y-px hover:bg-violet-600 hover:shadow-violet-600/40 md:flex">
            <MessageCircle size={18} />
        </Link>

          <button
            className="z-[1001] rounded-md p-1 text-slate-800 md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className={`fixed left-0 right-0 top-[60px] z-[999] flex w-full flex-col gap-4 bg-slate-50 p-6 shadow-lg transition-all duration-300 md:hidden ${isMenuOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'}`}>
          <Link to="/" className="text-base font-semibold text-slate-800 transition-all hover:pl-2 hover:text-violet-600" onClick={closeMenu}>
            Home
          </Link>
         <Link to="/projects" className="text-base font-semibold text-slate-800 transition-all hover:pl-2 hover:text-violet-600" onClick={closeMenu}>
            Projects
          </Link>
          <Link to="/about" className="text-base font-semibold text-slate-800 transition-all hover:pl-2 hover:text-violet-600" onClick={closeMenu}>
            About
          </Link>
         <Link to="/contact" className="text-base font-semibold text-slate-800 transition-all hover:pl-2 hover:text-violet-600" onClick={closeMenu}>
            Get in Touch
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;