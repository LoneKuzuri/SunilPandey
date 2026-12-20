import React from 'react';
import { Link } from 'react-router-dom';
import projects from './projectData';
import './Projects.css';

const Projects = ({ showLimited = true, scrollAnimation = false }) => {
  const displayedProjects = showLimited ? projects.slice(0, 2) : projects;

  if (scrollAnimation) {
    return (
      <section className="projects-scroll-container">
        <div className="projects-scroll-track">
          {[...projects, ...projects].map((project, index) => (
            <div key={`${project.id}-${index}`} className="scroll-project-card">
              <Link
                className="project-image-link"
                to={`/projects/${project.id}`}
                aria-label={`View ${project.title} project details`}
              >
                <img src={project.image} alt={project.title} />
              </Link>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="project-container">
      <h1 className="project-title">
        Projects<span className="purple-dot">.</span>
      </h1>

      <div className="projects-grid">
        {displayedProjects.map((project) => (
          <div key={project.id} className="card-container">
            <Link
              className="project-image-link"
              to={`/projects/${project.id}`}
              aria-label={`View ${project.title} project details`}
            >
              <img src={project.image} alt={project.title} />
            </Link>
            <h2 className="card-title">{project.title}</h2>
            <p className="card-description">{project.description}</p>
          </div>
        ))}
      </div>

      {showLimited && (
        <div className="view-all-btn">
          <Link to="/projects">View All Projects</Link>
        </div>
      )}
    </section>
  );
};

export default Projects;