import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/portfolioData';

const base = import.meta.env.BASE_URL;

const Home = () => {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100vh-4rem)] w-full items-center bg-slate-50 transition-colors duration-200 dark:bg-slate-950"
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-col-reverse items-center justify-between gap-12 px-4 py-12 text-center sm:px-6 lg:flex-row lg:gap-10 lg:px-8 lg:py-20 lg:text-left">
        <div className="w-full flex-1 animate-[slide-in-left_0.7s_ease-out_both]">
          <p className="mb-4 flex items-center justify-center text-base font-medium text-slate-600 dark:text-slate-300 sm:text-lg lg:justify-start">
            Hey, I&apos;m {siteConfig.brand}
            <span className="ml-2 inline-block animate-[wave_2s_ease-in-out_infinite] text-xl" aria-hidden="true">
              👋
            </span>
          </p>

          <h1 className="mb-6 text-[clamp(2.15rem,4.8vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-slate-100">
            <span className="block lg:whitespace-nowrap">
              <span className="text-violet-700 dark:text-violet-400">Full</span>-Stack Developer
            </span>
            <span className="mt-1 block lg:whitespace-nowrap">
              UI/UX <span className="text-violet-700 dark:text-violet-400">Designer</span>
            </span>
          </h1>

          <p className="mx-auto mb-9 max-w-[500px] text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg lg:mx-0">
            I&apos;m a {siteConfig.role} based in {siteConfig.location}. I build fast, accessible web
            applications and clean interfaces users love.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              to="/contact"
              className="rounded-lg bg-violet-700 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-violet-700/20 transition-all hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:bg-violet-600 dark:shadow-violet-950/50 dark:hover:bg-violet-500 dark:focus-visible:outline-violet-400 sm:text-base"
            >
              Get In Touch
            </Link>
            <Link
              to="/projects"
              className="rounded-lg border-[1.5px] border-violet-700 bg-white px-7 py-3.5 text-sm font-semibold text-violet-700 transition-all hover:-translate-y-0.5 hover:bg-violet-50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:border-violet-400/70 dark:bg-slate-900 dark:text-violet-300 dark:hover:bg-violet-500/15 dark:focus-visible:outline-violet-400 sm:text-base"
            >
              Browse Projects
            </Link>
          </div>
        </div>

        <div className="flex flex-1 animate-[slide-in-right_0.7s_ease-out_both] justify-center lg:justify-end">
          <div className="relative h-[clamp(230px,58vw,360px)] w-[clamp(230px,58vw,360px)] animate-[float_4s_ease-in-out_infinite]">
            <div
              className="absolute inset-0 rounded-full border-2 border-violet-700/20 dark:border-violet-400/35"
              aria-hidden="true"
            />
            <div
              className="absolute inset-4 rounded-full border-2 border-white bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/50"
              aria-hidden="true"
            />
            <div className="absolute inset-6 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <img
                className="h-full w-full object-cover"
                src={`${base}images/profile.webp`}
                alt="Portrait of Sunil Pandey, Full-Stack Developer"
                width="360"
                height="360"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
