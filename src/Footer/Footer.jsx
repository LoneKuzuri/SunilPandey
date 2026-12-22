import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import SocialIcon from '../components/SocialIcon';
import { siteConfig, socialLinks } from '../data/portfolioData';

const Footer = () => {
  const { pathname } = useLocation();
  const isOnContact = pathname === '/contact';
  const isOnProjects = pathname === '/projects';
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white text-slate-800 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
      <div className="mx-auto w-full max-w-[1100px] px-4 py-12 text-center sm:px-6 lg:px-8">
        <div>
          <h2 className="mb-3 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
            Interested in working together<span className="text-violet-700 dark:text-violet-400">?</span>
          </h2>
          <p className="mx-auto mb-6 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Open to freelance builds, collaborations, and full-time software engineering roles.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {!isOnContact && (
              <Link
                to="/contact"
                className="rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500 dark:focus-visible:outline-violet-400"
              >
                Get In Touch
              </Link>
            )}
            {!isOnProjects && (
              <Link
                to="/projects"
                className="rounded-lg border-[1.5px] border-violet-700 bg-white px-6 py-3 text-sm font-semibold text-violet-700 transition-all hover:-translate-y-0.5 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:border-violet-400/70 dark:bg-slate-900 dark:text-violet-300 dark:hover:bg-violet-500/15 dark:focus-visible:outline-violet-400"
              >
                Browse Projects
              </Link>
            )}
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <Link to="/" className="transition-colors hover:text-violet-700 dark:hover:text-violet-400">Home</Link>
          <Link to="/projects" className="transition-colors hover:text-violet-700 dark:hover:text-violet-400">Projects</Link>
          <Link to="/about" className="transition-colors hover:text-violet-700 dark:hover:text-violet-400">About</Link>
          <Link to="/contact" className="transition-colors hover:text-violet-700 dark:hover:text-violet-400">Contact</Link>
        </nav>

        <div className="mt-6 flex justify-center gap-5 text-xl">
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="rounded-md p-1.5 text-slate-600 transition-colors hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:text-slate-400 dark:hover:text-violet-400 dark:focus-visible:outline-violet-400"
            >
              <SocialIcon id={social.id} />
            </a>
          ))}
        </div>

        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
