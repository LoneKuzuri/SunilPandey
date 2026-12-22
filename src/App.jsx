import React, { useEffect } from 'react';
import { HashRouter as Router, Link, Route, Routes, useLocation } from 'react-router-dom';

import Navbar from './HomePage/Navbar';
import Home from './HomePage/Home';
import Projects from './Projects/Projects';
import Experience from './Experience/Experience';
import Skills from './Skills/Skills';
import About from './About/About';
import Footer from './Footer/Footer';
import Contact from './Contact/Contact';
import ProjectsPage from './ProjectsPage/ProjectsPage';
import ProjectDetails from './Projects/ProjectDetails';
import WebsiteComingSoon from './Projects/WebsiteComingSoon';
import AboutPage from './AboutPage/AboutPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

const NotFound = () => (
  <main className="mx-auto flex min-h-[60vh] w-full max-w-[1100px] flex-col items-start justify-center px-4 py-16 sm:px-6 lg:px-8">
    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-400">
      404
    </p>
    <h1 className="mb-4 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-5xl">
      Page not found
    </h1>
    <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
      The page you are looking for doesn&apos;t exist or may have moved.
    </p>
    <Link
      to="/"
      className="rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
    >
      Back to Home
    </Link>
  </main>
);

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <main>
                  <Home />
                  <Projects />
                  <Experience />
                  <Skills />
                  <About />
                </main>
              }
            />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectDetails />} />
            <Route path="/website-coming-soon" element={<WebsiteComingSoon />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
