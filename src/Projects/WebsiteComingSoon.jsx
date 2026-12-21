import React from 'react';
import { Link } from 'react-router-dom';

const WebsiteComingSoon = () => (
  <main className="flex min-h-[65vh] flex-col items-start justify-center bg-slate-50 px-4 py-8 text-slate-800 sm:px-8">
    <h1 className="mb-4 text-3xl font-bold sm:text-5xl">Website will be connected soon</h1>
    <p className="mb-6 max-w-3xl text-lg leading-8 text-slate-600">The project website is not available yet. Please check back soon.</p>
    <Link className="font-semibold text-violet-700 hover:underline" to="/projects">Back to projects</Link>
  </main>
);

export default WebsiteComingSoon;
