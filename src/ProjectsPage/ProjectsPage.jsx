import React from 'react';
import Projects from '../Projects/Projects';
import './ProjectsPage.css';

const ProjectsPage = () => (
  <main className="projects-page">
    <section className="projects-page-intro">
      <p className="section-eyebrow">SELECTED WORK · 2024—2026</p>
      <h1>Ideas made <em>real.</em></h1>
      <p>A collection of digital products and web experiences exploring the space between thoughtful design and practical engineering.</p>
    </section>
    <Projects showLimited={false} />
  </main>
);

export default ProjectsPage;