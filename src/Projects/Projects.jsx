import React from 'react';
import { Link } from 'react-router-dom';
import projects from './projectData';

export const ProjectCard = ({ project }) => {
  const isLive = Boolean(project.websiteUrl);
  const techStack = Array.isArray(project.techStack) ? project.techStack : [];

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-700/30 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:border-slate-800 dark:bg-slate-800/70 dark:hover:border-violet-400/40 dark:hover:shadow-black/40 dark:focus-visible:outline-violet-400"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          width="640"
          height="400"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-700/80 dark:text-slate-200">
            {project.category}
          </span>
          {isLive && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
              Live Site
            </span>
          )}
        </div>

        <h3 className="mb-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-violet-700 dark:text-slate-100 dark:group-hover:text-violet-400">
          {project.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        {techStack.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-violet-700/5 px-2 py-0.5 text-[11px] font-medium text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <span className="inline-flex items-center gap-1 text-sm font-semibold text-violet-700 dark:text-violet-400">
          View details
          <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
            &rarr;
          </span>
        </span>
      </div>
    </Link>
  );
};

const Projects = () => {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section
      id="projects"
      className="border-t border-slate-200/70 bg-white transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mx-auto w-full max-w-[1100px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
              Projects<span className="text-violet-700 dark:text-violet-400">.</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Selected web applications, storefronts, and travel platforms I&apos;ve built.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-sm font-semibold text-violet-700 transition-colors hover:text-violet-800 hover:underline dark:text-violet-400 dark:hover:text-violet-300 sm:text-base"
          >
            View all {projects.length} projects &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/projects"
            className="inline-block rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500 dark:focus-visible:outline-violet-400"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
