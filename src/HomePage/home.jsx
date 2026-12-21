import { Link } from 'react-router-dom';

const base = import.meta.env.BASE_URL;

const Home = () => {
  return (
    <section className="flex min-h-screen w-full items-center bg-slate-50 pt-[60px]" id="home">
      <div className="mx-auto flex w-full flex-col items-center justify-between gap-10 px-6 py-10 text-center min-[1200px]:flex-row min-[1200px]:gap-[90px] min-[1200px]:px-12 min-[1200px]:text-left">
        <div className="w-full flex-1 animate-[slide-in-left_0.8s_ease-out]">
          <div className="mb-5 flex items-center justify-center text-lg font-medium text-slate-500 min-[1200px]:justify-start">
            Hey, I'm Sunil
            <span className="ml-2 animate-[wave_2s_infinite] text-xl">👋</span>
          </div>

          <h1 className="mb-6 text-[clamp(2.25rem,8vw,4.5rem)] font-extrabold leading-tight">
            <span className="text-violet-500">Full</span>-Stack Developer
          </h1>
          <h1 className="mb-6 text-[clamp(2.25rem,8vw,4.5rem)] font-extrabold leading-tight">
            UI/UX <span className="text-violet-500">Designer</span>
          </h1>

          <p className="mx-auto mb-10 max-w-[500px] text-base leading-relaxed text-slate-500 sm:text-lg min-[1200px]:mx-0">
            I'm a frontend developer based in Nepal. I'll help you build beautiful websites your users will love.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row min-[1200px]:justify-start">
            <Link to="/contact" className="rounded-lg bg-violet-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/30 transition-all hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-xl">Get In Touch</Link>
            <Link to="/projects" className="rounded-lg border border-violet-500 bg-white px-7 py-3.5 font-semibold text-violet-500 transition-all hover:-translate-y-0.5 hover:bg-violet-50 hover:shadow-lg">Browse Projects</Link>
          </div>
        </div>

        <div className="flex flex-1 animate-[slide-in-right_0.8s_ease-out] justify-center">
          <div className="relative h-[clamp(230px,65vw,400px)] w-[clamp(230px,65vw,400px)] animate-[float_3s_ease-in-out_infinite]">
            <div className="absolute inset-0 rounded-full border-2 border-fuchsia-400 opacity-30"></div>
            <div className="absolute inset-5 rounded-full border-2 border-white bg-white shadow-2xl"></div>
            <div className="absolute inset-[30px] overflow-hidden rounded-full bg-slate-100">
              <img className="h-full w-full object-cover" src={`${base}images/profile.png`} alt="Sunil-Full-Stack Developer" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;