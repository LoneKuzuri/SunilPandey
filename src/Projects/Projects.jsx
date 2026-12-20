import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import './Projects.css';

const base = import.meta.env.BASE_URL;

const projects = [
  {
    id: 1,
    title: 'Himalayan Silk Journeys',
    category: 'Travel & hospitality',
    year: '2026',
    description: 'A considered digital experience for discovering Himalayan journeys, pairing destination storytelling with a clear path to planning a trip.',
    tags: ['Travel experience', 'Visual storytelling', 'Responsive design'],
    href: 'https://lonekuzuri-himalayan-silk-journeys.pandey-sunil.workers.dev/',
    featured: true,
  },
  {
    id: 2,
    title: 'TaskFlow',
    category: 'Productivity',
    year: 'Selected build',
    description: 'A task management experience designed around clear workflows, drag-and-drop organisation, and collaborative work.',
    image: 'images/taskflow.avif',
    tags: ['Task management', 'Collaboration'],
  },
  {
    id: 3,
    title: 'EcoCart',
    category: 'E-commerce',
    year: 'Selected build',
    description: 'An online shopping concept focused on making environmentally conscious products easier to discover and purchase.',
    image: 'images/ecoCart.avif',
    tags: ['E-commerce', 'Shopping experience'],
  },
  {
    id: 4,
    title: 'EventPlanner',
    category: 'Web application',
    year: 'Selected build',
    description: 'A planning tool that brings event details and organisation into one straightforward digital workspace.',
    image: 'images/eventPlanner.avif',
    tags: ['Planning', 'Web application'],
  },
  {
    id: 5,
    title: 'FoodieFinder',
    category: 'Discovery platform',
    year: 'Selected build',
    description: 'A restaurant discovery interface built around finding places, exploring options, and comparing reviews.',
    image: 'images/FoodBlog.png',
    tags: ['Discovery', 'Search experience'],
  },
];

const MountainArtwork = () => (
  <div className="mountain-artwork">
    <div className="mountain-art-top">
      <span>NEPAL · THE HIMALAYAS</span>
      <span>01 / 05</span>
    </div>
    <div className="mountain-art-title">HIMALAYAN<br /><em>SILK JOURNEYS</em></div>
    <svg className="mountain-lines" viewBox="0 0 720 280" role="presentation" aria-hidden="true">
      <path d="M0 220 L105 150 L165 181 L278 42 L340 115 L400 65 L490 164 L560 108 L720 214" />
      <path d="M0 244 L120 191 L204 218 L320 120 L388 172 L474 128 L555 205 L642 166 L720 224" />
      <path d="M0 270 L140 224 L250 242 L365 186 L470 233 L575 198 L720 258" />
      <path d="M278 42 L300 91 L320 120 L340 115 L359 139" className="mountain-snow" />
    </svg>
    <div className="mountain-art-bottom">
      <span>Journeys shaped around you</span>
      <span>DISCOVER THE JOURNEY <ArrowUpRight size={14} /></span>
    </div>
  </div>
);

const ProjectCard = ({ project }) => (
  <article className={'project-card' + (project.featured ? ' project-card-featured' : '')}>
    <div className={'project-visual' + (project.featured ? ' project-visual-featured' : '')}>
      {project.featured ? (
        <MountainArtwork />
      ) : (
        <img src={base + project.image} alt={project.title + ' project preview'} loading="lazy" />
      )}
      <span className="project-number">0{project.id}</span>
    </div>

    <div className="project-content">
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      {project.href ? (
        <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
          Visit live project <ExternalLink size={15} />
        </a>
      ) : (
        <span className="project-static-link">Selected project <ArrowUpRight size={15} /></span>
      )}
    </div>
  </article>
);

const Projects = ({ showLimited = true }) => {
  const displayedProjects = showLimited ? projects.slice(0, 3) : projects;

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading-row">
        <div>
          <p className="section-eyebrow">A FEW THINGS I'VE BUILT</p>
          <h2 className="section-title">Selected <em>work.</em></h2>
          <p className="section-intro">A mix of product interfaces, web experiences, and practical tools — shaped by curiosity and care.</p>
        </div>
        {showLimited && (
          <Link to="/projects" className="text-link">View all projects <ArrowUpRight size={17} /></Link>
        )}
      </div>

      <div className="projects-grid">
        {displayedProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
};

export default Projects;