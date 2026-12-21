import React from 'react'

const About = () => {
  return (
    <div className="w-full bg-neutral-50 px-4 py-12 leading-relaxed text-neutral-800 sm:px-8 sm:py-20">
      <h1 className="relative mb-10 inline-block text-3xl font-bold text-neutral-900 after:absolute after:-bottom-2.5 after:left-0 after:h-[3px] after:w-12 after:rounded after:bg-violet-700 sm:text-4xl">My Story<span className="text-violet-700">.</span></h1>

      <p className="mb-5 text-base leading-8 text-neutral-700">
        My journey into tech started in <span className="font-semibold text-violet-700">2024</span>, driven by a genuine curiosity for how the web works and a passion for crafting experiences that look and feel great. I started by learning the fundamentals — HTML, CSS, and JavaScript — and quickly fell in love with <span className="font-semibold text-violet-700">frontend development</span> and <span className="font-semibold text-violet-700">UI/UX design</span>.
      </p>

      <p className="mb-5 text-base leading-8 text-neutral-700">
        My first real-world step was an internship at <span className="font-semibold text-violet-700">FourBit Technologies</span>.
      </p>

      <p className="mb-5 text-base leading-8 text-neutral-700">
        Building on that experience, I joined <span className="font-semibold text-violet-700">Corpola Tech</span> as a FullStack Developer and UI/UX Designer, the role I'm currently in. Here I work across in-house and client projects using <span className="font-semibold text-violet-700">React.js, JavaScript, Sass,</span> and CSS, while also taking ownership of design decisions to ensure every interface is responsive, accessible, and cross-browser tested.
      </p>

      <p className="mb-5 text-base leading-8 text-neutral-700">
        Along the way I've developed a solid set of skills spanning <span className="font-semibold text-violet-700">responsive design</span>, wireframing, user research, and frontend engineering, always with the goal of bridging the gap between great design and clean, maintainable code.
      </p>

      <p className="text-base leading-8 text-neutral-700">
        I'm still early in my journey, but I show up every day committed to growing, building, and creating things I'm proud of. And honestly? I love what I do! 💜
      </p>
    </div>
  )
}

export default About;