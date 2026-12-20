import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.classList.toggle('mobile-menu-open', isMenuOpen);
    return () => document.body.classList.remove('mobile-menu-open');
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Main navigation">
        <Link to="/" className="nav-brand" onClick={closeMenu} aria-label="Sunil Pandey home">
          <span className="brand-monogram">SP<span>.</span></span>
          <span className="brand-name">Sunil Pandey<small>Developer &amp; Designer</small></span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/projects" className="nav-link">Projects</Link>
          <Link to="/#experience" className="nav-link">Experience</Link>
          <Link to="/about" className="nav-link">About</Link>
        </div>

        <div className="nav-actions">
          <Link to="/contact" className="nav-cta">
            Let's talk <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div className={'mobile-menu' + (isMenuOpen ? ' mobile-menu-open' : '')}>
        <Link to="/" className="mobile-nav-link" onClick={closeMenu}>Home</Link>
        <Link to="/projects" className="mobile-nav-link" onClick={closeMenu}>Projects</Link>
        <Link to="/#experience" className="mobile-nav-link" onClick={closeMenu}>Experience</Link>
        <Link to="/about" className="mobile-nav-link" onClick={closeMenu}>About</Link>
        <Link to="/contact" className="mobile-nav-cta" onClick={closeMenu}>Let's talk <ArrowUpRight size={17} /></Link>
      </div>
    </header>
  );
};

export default Navbar;