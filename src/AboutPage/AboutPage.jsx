import React, { useState } from 'react';

const experienceData = [
 {
      company: 'FourBit Technologies',
      role: 'Frontend Developer Intern @ FourBit Technologies',
      date: 'March - June 2025',
      points: [
        'Worked with a team to build a marketing website and e-commerce platform for blistabloc, an ambitious startup.',
        'Helped solidify a brand direction for blistabloc that spans both packaging and web.',
        'Interfaced with clients on a weekly basis, providing technological expertise.'
      ]
    },
    {
      company: 'Corpola Tech',
      role: 'FullStack Developer @ Corpola Tech',
      date: 'Aug 2026 - Present',
      points: [
        'Developed and maintained code for in-house and client websites primarily using HTML, CSS, Sass, JavaScript, and React.js',
        'Manually tested sites in various browsers and mobile devices to ensure cross-browser compatibility and responsiveness.',
        'Clients included Reliance College'
      ]
    },
];

const skillsData = [
  {
    title: 'Web Design',
    list: ['UI/UX Design', 'Responsive Design', 'Wireframing', 'User Research'],
  },
  {
    title: 'Frontend',
    list: ['JavaScript', 'ReactJS', 'CSS3'],
  },
  {
    title: 'Soft Skills',
    list: ['Communication', 'Collaboration', 'Commitment', 'Leadership'],
  },
];

const AboutPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="bg-gray-50 px-4 py-10 text-neutral-800 sm:px-8">
      {/* About Me */}
      <section className="mb-12">
        <h1 className="relative mb-6 inline-block text-3xl font-bold after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-0 after:animate-[underline_1.2s_ease-out_0.5s_forwards] after:rounded after:bg-violet-700 sm:text-4xl">About <span className="text-violet-700">Me</span></h1>
        <p className="max-w-[700px] text-base leading-relaxed opacity-0 animate-[fade-in_1s_ease-out_0.8s_forwards] sm:text-lg">
          Hello! I'm <strong>Sunil Pandey</strong>, a passionate Frontend Developer from Nepal 🇳🇵.
          I enjoy crafting user-friendly interfaces using React, JavaScript, and modern CSS tools. <br /><br />
          I'm constantly learning and building cool web experiences that blend design and code.
        </p>
      </section>

      {/* Experience */}
      <section className="mb-12">
        <h2 className="relative mb-8 inline-block text-3xl font-bold after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-0 after:animate-[underline_1.2s_ease-out_0.5s_forwards] after:rounded after:bg-violet-700 sm:text-4xl">Experience<span className="text-violet-700">.</span></h2>
        <div className="flex flex-col gap-5">
          <div className="mb-2 flex flex-wrap gap-2.5">
            {experienceData.map((exp, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`rounded-md border px-4 py-2.5 font-medium transition-all hover:-translate-y-0.5 hover:shadow-md ${index === activeIndex ? 'border-violet-700 bg-violet-700 text-white shadow-md' : 'border-neutral-300 bg-white text-neutral-800 hover:border-violet-700 hover:text-violet-700'}`}
              >
                {exp.company}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-white p-5 shadow-md sm:p-6">
            <h3 className="mb-1 text-lg font-bold sm:text-xl">{experienceData[activeIndex].role}</h3>
            <p className="mb-3 text-sm text-neutral-500">{experienceData[activeIndex].date}</p>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed">
              {experienceData[activeIndex].points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="relative mb-8 inline-block text-3xl font-bold after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-0 after:animate-[underline_1.2s_ease-out_0.5s_forwards] after:rounded after:bg-violet-700 sm:text-4xl">Skills<span className="text-violet-700">.</span></h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((group, index) => (
            <div key={index} className="rounded-xl bg-white p-5 shadow-md transition-transform hover:-translate-y-1">
              <h3 className="mb-3 flex items-center text-lg font-bold text-violet-700">{group.title}</h3>
              <ul className="list-none space-y-2 p-0">
                {group.list.map((item, i) => (
                  <li key={i} className="text-neutral-700">✓ {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
