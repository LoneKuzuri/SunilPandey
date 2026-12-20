import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import About from '../About/About';
import Experience from '../Experience/Experience';
import Skills from '../skills/Skills';
import './AboutPage.css';

const AboutPage = () => (
  <main className="about-page">
    <section className="about-page-intro">
      <p className="section-eyebrow">THE PERSON BEHIND THE WORK</p>
      <h1>Design-aware.<br /><em>Engineering-minded.</em></h1>
      <p>
        I'm Sunil — a developer who enjoys solving real problems with a mix of
        curiosity, product thinking, and careful implementation.
      </p>
      <span className="about-page-location"><MapPin size={15} /> Nepal</span>
      <a href="https://github.com/LoneKuzuri" target="_blank" rel="noreferrer" className="about-page-github">
        Explore my GitHub <ArrowUpRight size={16} />
      </a>
    </section>
    <About />
    <Experience />
    <Skills />
  </main>
);

export default AboutPage;