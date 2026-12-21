import React from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from './projectData';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <main className="min-h-[65vh] bg-slate-50 px-4 py-8 text-slate-800 sm:px-8 sm:py-12">
        <h1 className="mb-4 text-3xl font-bold">Project not found</h1>
        <Link className="font-semibold text-violet-700 hover:underline" to="/projects">Back to projects</Link>
      </main>
    );
  }

  return (
    <main className="min-h-[65vh] bg-slate-50 px-4 py-8 text-slate-800 sm:px-8 sm:py-12">
      <Link className="mb-6 inline-block font-semibold text-violet-700 hover:underline" to="/projects">← All projects</Link>

      <article className="mx-auto max-w-[1100px] overflow-hidden rounded-2xl bg-white shadow-lg">
        <img className="block max-h-[480px] w-full object-cover" src={project.image} alt={project.title} />

        <div className="p-6 sm:p-10 md:p-12">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-violet-700">Project</p>
          <h1 className="mb-4 text-3xl font-bold sm:text-5xl">{project.title}</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600">{project.details}</p>

          <section className="my-8" aria-labelledby="project-highlights-title">
            <h2 className="mb-3 text-xl font-semibold" id="project-highlights-title">Highlights</h2>
            <ul className="grid gap-2.5 pl-5 leading-relaxed text-slate-600">
              {project.highlights.map((highlight) => (
                <li className="list-disc" key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>

          {project.websiteUrl ? (
            <a
              className="inline-block rounded-lg bg-violet-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-violet-700"
              href={project.websiteUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit site
            </a>
          ) : (
            <Link className="inline-block rounded-lg bg-violet-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-violet-700" to="/website-coming-soon">
              Visit site
            </Link>
          )}
        </div>
      </article>
    </main>
  );
};

export default ProjectDetails;
