import React from 'react';

const Skills = () => {
  const sdata = [
    {
      title: 'Web Design',
      list: [
        'UI/UX Design',
        'Responsive Design',
        'Wireframing',
        'User Research'
      ]
    },
    {
      title: 'Frontend',
      list: [
        'Javascript',
        'ReactJS',
        'CSS',
      ]
    },
    {
      title: 'Soft Skills',
      list: [
        'Effective Communication',
        'Collaboration',
        'Commitment',
        'Leadership',
      ]
    },
  ];

  return (
    <div className="bg-slate-50/95 px-4 py-12 sm:px-8 sm:py-16">
      <h2 className="mb-10 text-left text-3xl font-bold text-slate-800 sm:text-4xl">Skills<span className="text-violet-500">.</span></h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sdata.map((skillGroup, index) => (
          <div key={index} className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
            <h3 className="mb-4 text-xl font-semibold text-slate-800">{skillGroup.title}</h3>
            <ul className="m-0 list-none p-0">
              {skillGroup.list.map((item, i) => (
                <li key={i} className="mb-3 text-base leading-relaxed text-slate-700">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
