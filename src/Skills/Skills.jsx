import React from 'react';
import {
  FaBootstrap,
  FaComments,
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaGitlab,
  FaHandshake,
  FaHtml5,
  FaJsSquare,
  FaLayerGroup,
  FaMobileAlt,
  FaNodeJs,
  FaPalette,
  FaProjectDiagram,
  FaReact,
  FaSearch,
  FaTrophy,
  FaUsers,
} from 'react-icons/fa';
import { SiPostgresql } from 'react-icons/si';

const engineeringRibbon = [
  { name: 'React.js', icon: FaReact, color: '#06b6d4' },
  { name: 'JavaScript', icon: FaJsSquare, color: '#eab308' },
  { name: 'Node.js', icon: FaNodeJs, color: '#22c55e' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#3b82f6' },
  { name: 'HTML5', icon: FaHtml5, color: '#f97316' },
  { name: 'CSS3', icon: FaCss3Alt, color: '#2563eb' },
  { name: 'Bootstrap', icon: FaBootstrap, color: '#8b5cf6' },
  { name: 'Git', icon: FaGitAlt, color: '#ef4444' },
  { name: 'GitHub', icon: FaGithub, color: 'currentColor' },
  { name: 'GitLab', icon: FaGitlab, color: '#ea580c' },
  { name: 'Docker', icon: FaDocker, color: '#0284c7' },
];

const designAndSoftRibbon = [
  { name: 'UI/UX Design', icon: FaPalette, color: '#a855f7' },
  { name: 'Responsive Design', icon: FaMobileAlt, color: '#0ea5e9' },
  { name: 'Wireframing', icon: FaLayerGroup, color: '#6366f1' },
  { name: 'User Research', icon: FaSearch, color: '#14b8a6' },
  { name: 'Agile / Scrum', icon: FaProjectDiagram, color: '#ec4899' },
  { name: 'Communication', icon: FaComments, color: '#8b5cf6' },
  { name: 'Collaboration', icon: FaUsers, color: '#3b82f6' },
  { name: 'Commitment', icon: FaHandshake, color: '#10b981' },
  { name: 'Leadership', icon: FaTrophy, color: '#f59e0b' },
];

const SkillPill = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="inline-flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-5 py-3 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-700/40 hover:bg-white hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800/80 dark:hover:border-violet-400/50 dark:hover:bg-slate-800">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs dark:bg-slate-900"
        style={{ color: item.color }}
      >
        <Icon className="text-xl" aria-hidden="true" />
      </span>
      <span className="whitespace-nowrap text-sm font-semibold text-slate-800 dark:text-slate-100 sm:text-[0.95rem]">
        {item.name}
      </span>
    </div>
  );
};

const SkillRibbon = ({ label, items, direction = 'left' }) => {
  const directionClass = direction === 'right' ? 'skills-ribbon-right' : 'skills-ribbon-left';

  return (
    <div>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <div className="skills-ribbon-mask overflow-hidden py-1.5">
        <div className={`skills-ribbon-track flex w-max ${directionClass}`}>
          <div className="flex shrink-0 gap-4 pr-4">
            {items.map((item) => (
              <SkillPill key={item.name} item={item} />
            ))}
          </div>
          <div className="skills-ribbon-clone flex shrink-0 gap-4 pr-4" aria-hidden="true">
            {items.map((item) => (
              <SkillPill key={`clone-${item.name}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Skills = ({ embedded = false }) => {
  const content = (
    <>
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
          Skills<span className="text-violet-700 dark:text-violet-400">.</span>
        </h2>
        <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Technologies, design practices, and team skills I use to ship reliable web products.
        </p>
      </div>

      <div className="space-y-8">
        <SkillRibbon
          label="Engineering Stack & Tools"
          items={engineeringRibbon}
          direction="left"
        />
        <SkillRibbon
          label="Design, Process & Soft Skills"
          items={designAndSoftRibbon}
          direction="right"
        />
      </div>
    </>
  );

  if (embedded) {
    return <section aria-label="Skills">{content}</section>;
  }

  return (
    <section
      id="skills"
      className="border-t border-slate-200/70 bg-white transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mx-auto w-full max-w-[1100px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {content}
      </div>
    </section>
  );
};

export default Skills;
