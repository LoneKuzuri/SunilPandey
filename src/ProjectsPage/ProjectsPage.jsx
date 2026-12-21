import React from 'react';
import Projects from '../Projects/Projects';

const ProjectsPage = () => {
  return (
    <div>
      <section id='projects' className="bg-slate-50 px-4 pb-8 pt-16 text-center sm:px-8 sm:pt-20">
        <h1 className="mb-4 animate-[fade-in-left_1.2s_ease_forwards] text-3xl font-bold text-slate-800 sm:text-5xl">Welcome to My <span className="text-violet-500">Best</span> Creations</h1>
        <p className="mx-auto max-w-[700px] animate-[fade-in-right_1.2s_ease_0.3s_forwards] text-base leading-relaxed text-slate-600 sm:text-xl">I build stylish and functional web apps.</p>
      </section>
      
      <Projects showLimited={false} scrollAnimation={true} />
    </div>
  );
};

export default ProjectsPage;