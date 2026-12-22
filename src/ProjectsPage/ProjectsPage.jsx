import React, { useMemo, useState } from 'react';
import projects from '../Projects/projectData';
import { ProjectCard } from '../Projects/Projects';

const ProjectsPage = () => {
  const categories = useMemo(
    () => ['All', 'Live', ...new Set(projects.map((project) => project.category))],
    []
  );
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : activeCategory === 'Live'
        ? projects.filter((project) => Boolean(project.websiteUrl))
        : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto w-full max-w-[1100px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section className="mb-10 animate-[fade-up_0.6s_ease-out_both] text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-400">
            Selected Work
          </p>
          <h1 className="mb-4 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-5xl">
            My <span className="text-violet-700 dark:text-violet-400">Projects</span>
          </h1>
          <p className="mx-auto max-w-[640px] text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            A collection of web applications, storefronts, and travel experiences focused on clean UI
            and practical usability.
          </p>
        </section>

        {/* Category Filter */}
        <div
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-400 ${
                  isSelected
                    ? 'bg-violet-700 text-white shadow-sm dark:bg-violet-600'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-violet-700/40 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-400/50 dark:hover:text-violet-300'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <section aria-label="Projects list">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProjectsPage;
