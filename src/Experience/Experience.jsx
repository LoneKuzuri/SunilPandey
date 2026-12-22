import React, { useEffect, useRef, useState } from 'react';
import { experienceData } from '../data/portfolioData';

const CompanyPanel = ({ data, visible, panelId, tabId }) => {
  const { role, companyLabel, date, location, type, points } = data;
  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      className={`min-w-0 flex-1 transition-all duration-200 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold leading-snug text-slate-900 dark:text-slate-100">
            {role}{' '}
            <span className="text-violet-700 dark:text-violet-400">{companyLabel}</span>
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {date} · {location}
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-violet-700/20 bg-violet-700/10 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/15 dark:text-violet-300">
          {type}
        </span>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            <span className="mt-1 shrink-0 text-sm font-bold text-violet-700 dark:text-violet-400" aria-hidden="true">
              &#10003;
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Experience = ({ embedded = false }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSwitch = (index) => {
    if (index === activeIndex) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(false);
    timerRef.current = setTimeout(() => {
      setActiveIndex(index);
      setVisible(true);
    }, 150);
  };

  const handleKeyDown = (event, index) => {
    const count = experienceData.length;
    let nextIndex = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      handleSwitch(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const active = experienceData[activeIndex];
  const content = (
    <>
      <h2 className="mb-10 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
        Experience<span className="text-violet-700 dark:text-violet-400">.</span>
      </h2>

      <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-12">
        <div
          role="tablist"
          aria-label="Work experience"
          className="flex flex-wrap gap-1 border-b-2 border-slate-200 dark:border-slate-800 md:min-w-[200px] md:flex-col md:border-b-0 md:border-l-2"
        >
          {experienceData.map((exp, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={exp.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`exp-tab-${exp.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`exp-panel-${exp.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleSwitch(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`relative -mb-0.5 flex items-center justify-between gap-2 rounded-t-md border-b-2 px-4 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-violet-700 dark:focus-visible:outline-violet-400 md:-ml-0.5 md:mb-0 md:rounded-r-md md:rounded-tl-none md:border-b-0 md:border-l-2 md:py-3 ${
                  isSelected
                    ? 'border-violet-700 bg-violet-700/5 font-semibold text-violet-700 dark:border-violet-400 dark:bg-violet-400/10 dark:text-violet-300 md:border-l-violet-700 dark:md:border-l-violet-400'
                    : 'border-transparent text-slate-600 hover:bg-violet-700/5 hover:text-violet-700 dark:text-slate-400 dark:hover:bg-violet-400/10 dark:hover:text-violet-300'
                }`}
              >
                <span>{exp.company}</span>
                {exp.type === 'Current' && (
                  <span
                    className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500"
                    aria-label="Current role"
                    title="Current role"
                  />
                )}
              </button>
            );
          })}
        </div>

        <CompanyPanel
          data={active}
          visible={visible}
          tabId={`exp-tab-${active.id}`}
          panelId={`exp-panel-${active.id}`}
        />
      </div>
    </>
  );

  if (embedded) {
    return <section aria-label="Experience">{content}</section>;
  }

  return (
    <section
      id="experience"
      className="border-t border-slate-200/70 bg-slate-50 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto w-full max-w-[1100px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {content}
      </div>
    </section>
  );
};

export default Experience;
