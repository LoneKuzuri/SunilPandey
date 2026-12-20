import React from 'react';
import { Braces, Cloud, Database, PanelsTopLeft, PenTool } from 'lucide-react';
import './skills.css';

const skillGroups = [
  {
    title: 'Product & Design',
    description: 'Turning user needs into considered interfaces.',
    icon: <PenTool size={19} />,
    skills: ['UI/UX Design', 'Figma', 'Wireframing', 'Prototyping', 'Responsive Design'],
  },
  {
    title: 'Frontend',
    description: 'Building accessible, responsive web experiences.',
    icon: <PanelsTopLeft size={19} />,
    skills: ['JavaScript', 'React.js', 'Next.js', 'HTML & CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    description: 'Creating the logic and services behind products.',
    icon: <Braces size={19} />,
    skills: ['Node.js', 'NestJS', 'REST APIs'],
  },
  {
    title: 'Data & Infrastructure',
    description: 'Working with the systems that support applications.',
    icon: <Database size={19} />,
    skills: ['PostgreSQL', 'Database Design', 'Docker', 'AWS'],
  },
];

const Skills = () => (
  <section className="skills-section" id="skills">
    <div className="skills-heading">
      <div>
        <p className="section-eyebrow">TOOLS OF THE TRADE</p>
        <h2 className="section-title">A practical <em>toolkit.</em></h2>
      </div>
      <p>Comfortable moving across the stack, with a design mindset at every stage.</p>
    </div>

    <div className="skills-grid">
      {skillGroups.map((group, index) => (
        <article className="skill-card" key={group.title}>
          <div className="skill-card-top">
            <span className="skill-icon">{group.icon}</span>
            <span className="skill-index">0{index + 1}</span>
          </div>
          <h3>{group.title}</h3>
          <p>{group.description}</p>
          <div className="skill-list">
            {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Skills;