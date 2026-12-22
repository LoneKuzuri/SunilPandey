import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import projects from './projectData';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const currentIndex = projects.findIndex((item) => item.id === projectId);
  const project = currentIndex !== -1 ? projects[currentIndex] : null;

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-[1100px] flex-col items-start justify-center px-4 py-12 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-400">
          404
        </p>
        <h1 className="mb-4 text-3xl font-bold text-slate-900 dark:text-slate-100">
          Project not found
        </h1>
        <Link
          className="font-semibold text-violet-700 hover:underline dark:text-violet-400"
          to="/projects"
        >
          &larr; Back to projects
        </Link>
      </main>
    );
  }

  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const techStack = Array.isArray(project.techStack) ? project.techStack : [];

  return (
    <main className="bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto w-full max-w-[1100px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <Link
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-800 hover:underline dark:text-violet-400 dark:hover:text-violet-300 sm:text-base"
          to="/projects"
        >
          <span aria-hidden="true">&larr;</span> All projects
        </Link>

        <article className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
              className="h-full w-full object-cover object-top"
              src={project.image}
              alt={project.title}
              width="1200"
              height="750"
            />
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-violet-700/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-700 dark:bg-violet-400/15 dark:text-violet-300">
                {project.category}
              </span>
              {project.websiteUrl ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                  Live Site
                </span>
              ) : (
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  Preview
                </span>
              )}
            </div>

            <h1 className="mb-2 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-5xl">
              {project.title}
            </h1>
            <p className="mb-6 text-base font-medium text-slate-500 dark:text-slate-400 sm:text-lg">
              {project.subtitle}
            </p>
            <p className="max-w-3xl text-base leading-8 text-slate-700 dark:text-slate-300 sm:text-lg">
              {project.details}
            </p>

            {techStack.length > 0 && (
              <section className="my-6" aria-labelledby="project-stack-title">
                <h2 className="mb-2.5 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400" id="project-stack-title">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-violet-700/20 bg-violet-700/5 px-3 py-1 text-xs font-semibold text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="my-8" aria-labelledby="project-highlights-title">
              <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-slate-100" id="project-highlights-title">
                Highlights
              </h2>
              <ul className="space-y-2.5 pl-0 text-slate-700 dark:text-slate-300">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      className="mt-1 shrink-0 text-sm font-bold text-violet-700 dark:text-violet-400"
                      aria-hidden="true"
                    >
                      &#10003;
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex flex-wrap items-center gap-3">
              {project.websiteUrl ? (
                <a
                  className="inline-flex items-center gap-2 rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500 dark:focus-visible:outline-violet-400"
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Live Site
                  <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
                </a>
              ) : (
                <div className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                  <span>Live deployment link is not connected yet.</span>
                  <Link
                    to="/contact"
                    className="font-semibold text-violet-700 hover:underline dark:text-violet-400"
                  >
                    Ask about this project &rarr;
                  </Link>
                </div>
              )}

              {project.githubUrl && (
                <a
                  className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-violet-700/50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub aria-hidden="true" />
                  View Source
                </a>
              )}
            </div>
          </div>
        </article>

        {/* Previous / Next project navigation */}
        <nav aria-label="More projects" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            to={`/projects/${prevProject.id}`}
            className="rounded-xl border border-slate-200/80 bg-white p-4 transition-all hover:border-violet-700/40 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-400/40"
          >
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              &larr; Previous Project
            </span>
            <span className="mt-1 block text-base font-bold text-slate-900 dark:text-slate-100">
              {prevProject.title}
            </span>
          </Link>
          <Link
            to={`/projects/${nextProject.id}`}
            className="rounded-xl border border-slate-200/80 bg-white p-4 text-left transition-all hover:border-violet-700/40 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-400/40 sm:text-right"
          >
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Next Project &rarr;
            </span>
            <span className="mt-1 block text-base font-bold text-slate-900 dark:text-slate-100">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
};

export default ProjectDetails;
