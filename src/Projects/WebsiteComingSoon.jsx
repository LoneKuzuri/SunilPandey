import React from 'react';
import { Link } from 'react-router-dom';

const WebsiteComingSoon = () => (
  <main className="mx-auto flex min-h-[60vh] w-full max-w-[1100px] flex-col items-start justify-center px-4 py-12 sm:px-6 lg:px-8">
    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-400">
      Coming Soon
    </p>
    <h1 className="mb-4 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-5xl">
      Website will be connected soon
    </h1>
    <p className="mb-8 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
      The live URL for this project is not available yet. Please check back soon or reach out if
      you would like a walkthrough.
    </p>
    <div className="flex flex-wrap gap-3">
      <Link
        className="rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
        to="/projects"
      >
        Back to Projects
      </Link>
      <Link
        className="rounded-lg border-[1.5px] border-violet-700 bg-white px-6 py-3 text-sm font-semibold text-violet-700 transition-colors hover:bg-violet-50 dark:border-violet-400/70 dark:bg-slate-900 dark:text-violet-300 dark:hover:bg-violet-500/15"
        to="/contact"
      >
        Contact Me
      </Link>
    </div>
  </main>
);

export default WebsiteComingSoon;
