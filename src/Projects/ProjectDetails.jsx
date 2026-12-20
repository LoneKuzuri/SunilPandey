import React from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from './projectData';
import './ProjectDetails.css';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <main className="project-details-page">
        <h1>Project not found</h1>
        <Link className="project-back-link" to="/projects">Back to projects</Link>
      </main>
    );
  }

  return (
    <main className="project-details-page">
      <Link className="project-back-link" to="/projects">← All projects</Link>

      <article className="project-details">
        <img className="project-details-image" src={project.image} alt={project.title} />

        <div className="project-details-content">
          <p className="project-details-eyebrow">Project</p>
          <h1>{project.title}</h1>
          <p className="project-details-overview">{project.details}</p>

          <section className="project-highlights" aria-labelledby="project-highlights-title">
            <h2 id="project-highlights-title">Highlights</h2>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>

          {project.websiteUrl ? (
            <a
              className="project-visit-link"
              href={project.websiteUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit site
            </a>
          ) : (
            <Link className="project-visit-link" to="/website-coming-soon">
              Visit site
            </Link>
          )}
        </div>
      </article>
    </main>
  );
};

export default ProjectDetails;
