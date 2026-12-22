import React from 'react';
import { Link } from 'react-router-dom';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { volunteeringData } from '../data/portfolioData';

const base = import.meta.env.BASE_URL;

const highlights = [
  { value: '2025', label: 'BSc. CSIT Graduate' },
  { value: '500+', label: 'Students Mentored' },
  { value: 'Full-Stack', label: 'React · Node · PG' },
];

const About = () => {
  return (
    <section
      id="about"
      className="border-t border-slate-200/70 bg-slate-50 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto w-full max-w-[1100px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
          {/* Left narrative column */}
          <div>
            <h2 className="relative mb-10 inline-block text-3xl font-bold text-slate-900 after:absolute after:-bottom-2.5 after:left-0 after:h-[3px] after:w-12 after:rounded after:bg-violet-700 dark:text-slate-100 dark:after:bg-violet-400 sm:text-4xl">
              My Story<span className="text-violet-700 dark:text-violet-400">.</span>
            </h2>

            <div className="max-w-[65ch] space-y-5 text-base leading-8 text-slate-700 dark:text-slate-300">
              <p>
                I graduated with a{' '}
                <span className="font-semibold text-violet-700 dark:text-violet-400">BSc. CSIT</span>{' '}
                from Tribhuvan University (2019–2025), driven by curiosity about how the web works
                and a passion for building interfaces that look crisp and feel effortless to use.
              </p>

              <p>
                In early 2025, I completed a React Developer internship at{' '}
                <span className="font-semibold text-violet-700 dark:text-violet-400">
                  FourBit Technology
                </span>
                , contributing to production frontend applications and learning collaborative
                engineering workflows.
              </p>

              <p>
                Since August 2025, I have worked as a Full Stack Developer at{' '}
                <span className="font-semibold text-violet-700 dark:text-violet-400">
                  Corpola Tech Pvt. Ltd.
                </span>
                , helping build and maintain a Corporate Learning Management System across{' '}
                <span className="font-semibold text-violet-700 dark:text-violet-400">
                  React.js, Node.js, and PostgreSQL
                </span>
                — from APIs and access control to responsive, accessible UIs.
              </p>

              <p>
                Outside client work, I organize tech meetups, Prompt Engineering sessions, and Open
                Source Bootcamps with{' '}
                <a
                  href={volunteeringData.organizationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-violet-700 hover:underline dark:text-violet-400"
                >
                  {volunteeringData.organization}
                  <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
                </a>
                , helping up-skill over{' '}
                <span className="font-semibold text-violet-700 dark:text-violet-400">
                  500 local students
                </span>
                .
              </p>
            </div>

            {/* Compact stats strip filling the left rhythm */}
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {highlights.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200/80 bg-white p-3.5 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-4 sm:text-left"
                >
                  <p className="text-lg font-extrabold text-violet-700 dark:text-violet-400 sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium leading-snug text-slate-600 dark:text-slate-400 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-800 hover:underline dark:text-violet-400 dark:hover:text-violet-300 sm:text-base"
              >
                Read more about my background &amp; education <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right studio portrait column */}
          <div className="mx-auto w-full max-w-[360px] lg:max-w-none">
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-violet-700/20 via-indigo-500/10 to-transparent blur-xl dark:from-violet-600/30 dark:via-indigo-500/15"
                aria-hidden="true"
              />
              <figure className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-black/50">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-slate-800">
                  <img
                    src={`${base}images/story-portrait.webp`}
                    alt="Sunil Pandey smiling in a charcoal blazer"
                    width="800"
                    height="1067"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-3 py-3 text-xs">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Sunil Pandey
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">Kathmandu, Nepal</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
