import React from 'react';
import { Link } from 'react-router-dom';
import projects from './projectData';

const Projects = ({ showLimited = true, scrollAnimation = false }) => {
  const displayedProjects = showLimited ? projects.slice(0, 2) : projects;

  if (scrollAnimation) {
    return (
      <section className="w-full overflow-hidden bg-slate-50 py-4 pb-12">
        <div className="flex w-max animate-project-scroll gap-8 px-8 hover:[animation-play-state:paused] max-md:gap-6 max-md:px-4">
          {[...projects, ...projects].map((project, index) => (
            <div key={`${project.id}-${index}`} className="w-[280px] shrink-0 rounded-2xl bg-white p-6 shadow-lg transition-transform hover:-translate-y-1.5 hover:shadow-xl max-md:w-[260px] max-md:p-5">
              <Link
                className="block w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                to={`/projects/${project.id}`}
                aria-label={`View ${project.title} project details`}
              >
                <img className="mb-4 h-[220px] w-full rounded-xl object-cover" src={project.image} alt={project.title} />
              </Link>
              <h2 className="mb-3 text-center text-xl font-semibold text-slate-800">{project.title}</h2>
              <p className="text-center leading-relaxed text-slate-600">{project.description}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full bg-slate-50 px-4 py-12 sm:px-8">
      <h1 className="mb-10 flex text-4xl font-bold text-slate-800 sm:text-[2.8rem]">
        Projects<span className="text-violet-500">.</span>
      </h1>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-8">
        {displayedProjects.map((project) => (
          <div key={project.id} className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-lg transition-all hover:-translate-y-1.5 hover:shadow-xl">
            <Link
              className="block w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
              to={`/projects/${project.id}`}
              aria-label={`View ${project.title} project details`}
            >
              <img className="mb-4 aspect-video h-[220px] w-full rounded-xl object-cover" src={project.image} alt={project.title} />
            </Link>
            <h2 className="mb-3 text-xl font-semibold text-slate-800">{project.title}</h2>
            <p className="leading-relaxed text-slate-600">{project.description}</p>
          </div>
        ))}
      </div>

      {showLimited && (
        <div className="mt-10 text-center">
          <Link className="inline-block rounded-lg bg-violet-500 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-violet-700" to="/projects">View All Projects</Link>
        </div>
      )}
    </section>
  );
};

export default Projects;