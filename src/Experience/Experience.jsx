import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import './Experience.css';

const experienceData = [
  {
    company: 'Corpola Tech',
    role: 'Full Stack Developer',
    companyLabel: 'Corpola Tech Pvt. Ltd.',
    date: 'October 2025 — Present',
    type: 'Current role',
    points: [
      'Build and maintain web applications and client-facing digital experiences across frontend, backend, and database layers.',
      'Work with React, Next.js, Node.js, NestJS, and PostgreSQL, with Docker and AWS in the development and delivery workflow.',
      'Contribute to product and interface decisions, translating requirements into responsive, maintainable software.',
    ],
  },
  {
    company: 'FourBit Technologies',
    role: 'Frontend Developer Intern',
    companyLabel: 'FourBit Technologies',
    date: 'March 2025 — June 2025',
    type: 'Internship',
    points: [
      'Worked with a team on a marketing website and e-commerce platform for blistabloc.',
      'Helped shape a consistent brand direction across packaging and the web experience.',
      'Collaborated with clients regularly, communicating design and implementation decisions.',
    ],
  },
];

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = experienceData[activeIndex];

  return (
    <section className="experience-section" id="experience">
      <div className="experience-heading">
        <div>
          <p className="section-eyebrow">WHERE I'VE CONTRIBUTED</p>
          <h2 className="section-title">Experience <em>& growth.</em></h2>
        </div>
        <p className="experience-intro">Learning by building with teams, clients, and real product challenges.</p>
      </div>

      <div className="experience-layout">
        <div className="company-list" role="tablist" aria-label="Work experience">
          {experienceData.map((item, index) => (
            <button
              type="button"
              key={item.company}
              role="tab"
              aria-selected={activeIndex === index}
              className={'company-button' + (activeIndex === index ? ' active' : '')}
              onClick={() => setActiveIndex(index)}
            >
              <span className="company-button-name">{item.company}</span>
              <span className="company-button-date">{item.date}</span>
              {index === 0 && <span className="company-current-dot" aria-label="Current role" />}
            </button>
          ))}
        </div>

        <article className="experience-details" role="tabpanel">
          <div className="experience-detail-top">
            <div>
              <span className="experience-company-label">{active.companyLabel}</span>
              <h3>{active.role}</h3>
              <p className="experience-date">{active.date}</p>
            </div>
            <span className="experience-badge">{active.type}</span>
          </div>
          <ul className="experience-points">
            {active.points.map((point) => (
              <li key={point}><Check size={16} /><span>{point}</span></li>
            ))}
          </ul>
          <div className="experience-footnote">Design thinking <span>·</span> Engineering <span>·</span> Collaboration <ArrowUpRight size={15} /></div>
        </article>
      </div>
    </section>
  );
};

export default Experience;