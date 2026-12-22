import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaCommentDots, FaTimes } from 'react-icons/fa';
import ThemeToggle from '../components/ThemeToggle';
import { siteConfig } from '../data/portfolioData';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const desktopLinkClass = ({ isActive }) =>
    `relative text-[0.95rem] font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-violet-700 after:transition-all dark:after:bg-violet-400 ${
      isActive
        ? 'text-violet-700 after:w-full dark:text-violet-400'
        : 'text-slate-600 after:w-0 hover:text-violet-700 hover:after:w-full dark:text-slate-300 dark:hover:text-violet-400'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2.5 text-base font-semibold transition-colors ${
      isActive
        ? 'bg-violet-700/10 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300'
        : 'text-slate-800 hover:bg-slate-100 hover:text-violet-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-violet-400'
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 h-16 w-full border-b border-slate-200/80 bg-slate-50/95 backdrop-blur-md transition-colors duration-200 dark:border-slate-800 dark:bg-slate-950/90">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-full w-full max-w-[1100px] items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <Link
            to="/"
            onClick={closeMenu}
            className="text-xl font-extrabold tracking-tight text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 dark:text-slate-100 dark:hover:text-violet-400 dark:focus-visible:outline-violet-400"
          >
            {siteConfig.brand}
            <span className="text-violet-700 dark:text-violet-400">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={desktopLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-violet-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-px hover:bg-violet-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500 dark:focus-visible:outline-violet-400"
            >
              <FaCommentDots className="text-sm" aria-hidden="true" />
              <span>Get in Touch</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="rounded-lg p-2 text-slate-800 transition-colors hover:bg-slate-200/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:focus-visible:outline-violet-400"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {isMenuOpen ? <FaTimes size={20} aria-hidden="true" /> : <FaBars size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Backdrop overlay (kept outside backdrop-blur header so position:fixed spans the viewport) */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-x-0 bottom-0 top-16 z-40 bg-slate-900/30 backdrop-blur-[2px] transition-opacity duration-200 dark:bg-black/55 md:hidden ${
          isMenuOpen ? 'opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      />

      {/* Mobile slide-down menu */}
      <div
        id="mobile-nav-menu"
        aria-hidden={!isMenuOpen}
        className={`fixed left-0 right-0 top-16 z-50 flex flex-col gap-1 border-b border-slate-200 bg-white p-4 shadow-xl transition-all duration-200 dark:border-slate-800 dark:bg-slate-900 md:hidden ${
          isMenuOpen
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            tabIndex={isMenuOpen ? 0 : -1}
            className={mobileLinkClass}
            onClick={closeMenu}
          >
            {item.label}
          </NavLink>
        ))}
        <Link
          to="/contact"
          tabIndex={isMenuOpen ? 0 : -1}
          onClick={closeMenu}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-violet-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
        >
          <FaCommentDots aria-hidden="true" />
          <span>Get in Touch</span>
        </Link>
      </div>
    </>
  );
};

export default Navbar;
