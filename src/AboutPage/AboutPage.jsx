import React from 'react';
import { Link } from 'react-router-dom';
import { FaExternalLinkAlt } from 'react-icons/fa';
import Experience from '../Experience/Experience';
import Skills from '../Skills/Skills';
import { educationData, siteConfig, volunteeringData } from '../data/portfolioData';

const base = import.meta.env.BASE_URL;

const AboutPage = () => {
  return (
    <main className="bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto w-full max-w-[1100px] space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:space-y-20 lg:px-8">
        {/* Intro with matching studio portrait */}
        <section className="grid animate-[fade-up_0.6s_ease-out_both] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-400">
              Background
            </p>
            <h1 className="relative mb-6 inline-block text-3xl font-bold text-slate-900 after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-0 after:animate-[underline_0.9s_ease-out_0.2s_forwards] after:rounded after:bg-violet-700 dark:text-slate-100 dark:after:bg-violet-400 sm:text-5xl">
              About <span className="text-violet-700 dark:text-violet-400">Me</span>
            </h1>
            <div className="max-w-[65ch] space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              <p>
                Hello! I&apos;m{' '}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  {siteConfig.name}
                </strong>
                , a {siteConfig.role} based in {siteConfig.location}. I build reliable web
                applications across the stack — combining clean UI/UX design with React.js, Node.js,
                and PostgreSQL.
              </p>
              <p>
                Alongside engineering enterprise software, I mentor students and organize community
                workshops at{' '}
                <a
                  href={volunteeringData.organizationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-violet-700 hover:underline dark:text-violet-400"
                >
                  {volunteeringData.organization}
                  <FaExternalLinkAlt className="text-[11px]" aria-hidden="true" />
                </a>{' '}
                focused on practical AI tooling and open-source collaboration.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={siteConfig.resumePath}
                download
                className="rounded-lg bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                Download Resume
              </a>
              <Link
                to="/contact"
                className="rounded-lg border-[1.5px] border-violet-700 bg-white px-5 py-2.5 text-sm font-semibold text-violet-700 transition-colors hover:bg-violet-50 dark:border-violet-400/70 dark:bg-slate-900 dark:text-violet-300 dark:hover:bg-violet-500/15"
              >
                Get In Touch
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[300px] lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-lg dark:border-slate-700/80 dark:bg-slate-900">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-slate-800">
                <img
                  src={`${base}images/story-portrait.webp`}
                  alt="Sunil Pandey smiling in a charcoal blazer"
                  width="800"
                  height="1067"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Shared Experience section */}
        <Experience embedded />

        {/* Shared Skills section */}
        <Skills embedded />

        {/* Education & Volunteering */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2" aria-label="Education and volunteering">
          <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
              Education<span className="text-violet-700 dark:text-violet-400">.</span>
            </h2>
            <div className="space-y-6">
              {educationData.map((edu) => (
                <div
                  key={edu.degree}
                  className="border-l-2 border-violet-700/30 pl-4 dark:border-violet-400/40"
                >
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-violet-700 dark:text-violet-400">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {edu.date} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
              Community<span className="text-violet-700 dark:text-violet-400">.</span>
            </h2>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {volunteeringData.role}
            </h3>
            <p className="mt-1 text-sm font-semibold">
              <a
                href={volunteeringData.organizationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-violet-700 transition-colors hover:text-violet-800 hover:underline dark:text-violet-400 dark:hover:text-violet-300"
              >
                {volunteeringData.organization}
                <FaExternalLinkAlt className="text-[11px]" aria-hidden="true" />
              </a>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {volunteeringData.date} · {volunteeringData.location}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {volunteeringData.summary}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {volunteeringData.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 shrink-0 font-bold text-violet-700 dark:text-violet-400"
                    aria-hidden="true"
                  >
                    &#10003;
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AboutPage;
