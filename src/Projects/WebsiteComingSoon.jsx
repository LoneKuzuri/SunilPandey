import React from 'react';
import { Link } from 'react-router-dom';
import './ProjectDetails.css';

const WebsiteComingSoon = () => (
  <main className="project-details-page website-coming-soon">
    <h1>Website will be connected soon</h1>
    <p>The project website is not available yet. Please check back soon.</p>
    <Link className="project-back-link" to="/projects">Back to projects</Link>
  </main>
);

export default WebsiteComingSoon;
