import React, { useState } from 'react';

const experienceData = [
  {
    company: 'FourBit Technologies',
    role: 'Frontend Developer Intern',
    company_label: '@ FourBit Technologies',
    date: 'March – June 2025',
    type: 'Internship',
    points: [
      'Worked with a team to build a marketing website and e-commerce platform for blistabloc, an ambitious startup.',
      'Helped solidify a brand direction for blistabloc that spans both packaging and web.',
      'Interfaced with clients on a weekly basis, providing technological expertise.',
    ],
  },
  {
    company: 'Corpola Tech',
    role: 'FullStack Developer',
    company_label: '@ Corpola Tech',
    date: 'Aug 2026 – Present',
    type: 'Current',
    points: [
      'Developed and maintained code for in-house and client websites primarily using HTML, CSS, Sass, JavaScript, and React.js.',
      'Manually tested sites in various browsers and mobile devices to ensure cross-browser compatibility and responsiveness.',
      'Clients included Reliance College.',
    ],
  },
];

const CompanyDetails = ({ data, visible }) => {
  const { role, company_label, date, type, points } = data;
  return (
    <div className={`min-w-0 flex-1 transition-all duration-200 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
      <div className="mb-1 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold leading-snug text-neutral-900">
            {role}&nbsp;<span className="text-violet-700">{company_label}</span>
          </h3>
          <p className="mb-5 mt-1 text-sm text-neutral-500">{date}</p>
        </div>
        <span className="shrink-0 rounded-full border border-violet-700/20 bg-violet-700/10 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-widest text-violet-700">{type}</span>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
        {points.map((point, i) => (
          <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-neutral-700">
            <span className="mt-1 shrink-0 text-sm text-violet-700">&#10003;</span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const handleSwitch = (index) => {
    if (index === activeIndex) return;
    setVisible(false);
    setTimeout(() => {
      setActiveIndex(index);
      setVisible(true);
    }, 180);
  };

  return (
    <div className="bg-neutral-50 px-4 py-12 sm:px-8 sm:py-20">
      <h2 className="mb-10 text-3xl font-bold text-neutral-900 sm:text-4xl">
        Experience<span className="text-violet-700">.</span>
      </h2>

      <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-12">
        <div className="flex flex-wrap gap-1 border-b-2 border-neutral-200 md:min-w-[180px] md:flex-col md:border-b-0 md:border-l-2">
          {experienceData.map((exp, index) => (
            <button
              key={index}
              className={`relative -mb-0.5 flex items-center justify-between gap-2 rounded-t-md border-b-2 px-4 py-2.5 text-left text-sm transition-colors md:-ml-0.5 md:mb-0 md:rounded-r-md md:rounded-tl-none md:border-b-0 md:border-l-2 md:py-3 ${index === activeIndex ? 'border-violet-700 bg-violet-700/5 font-semibold text-violet-700 md:border-l-violet-700' : 'border-transparent text-neutral-500 hover:bg-violet-700/5 hover:text-violet-700'}`}
              onClick={() => handleSwitch(index)}
            >
              <span className="company-button-name">{exp.company}</span>
              {exp.type.includes('Current') && (
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" aria-label="Current role" />
              )}
            </button>
          ))}
        </div>

        <CompanyDetails data={experienceData[activeIndex]} visible={visible} />
      </div>
    </div>
  );
};

export default Experience;