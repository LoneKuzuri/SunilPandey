import React, { useState, useEffect, useRef } from 'react';
import { FaEnvelope, FaPhone, FaCopy, FaCheck, FaGithub, FaLinkedin, FaTwitter, FaDownload, FaPaperPlane } from 'react-icons/fa';

const base = import.meta.env.BASE_URL; 
const contactEmail = 'pandeysuneel208@gmail.com';

const socialLinks = [
  { icon: <FaGithub />,   label: 'GitHub',   href: 'https://github.com/LoneKuzuri',     color: '#1a1a1a' },
  { icon: <FaLinkedin />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/sunil-pandey-242a782a0/', color: '#0a66c2' },
  { icon: <FaTwitter />,  label: 'Twitter',  href: 'https://x.com/kchhakhabar69',    color: '#1d9bf0' },
];

const Contact = () => {
  const [copied, setCopied]         = useState(null);
  const [formData, setFormData]     = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState(null);
  const [visible, setVisible]       = useState({});
  const refs = useRef({});

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setVisible((v) => ({ ...v, [e.target.dataset.id]: true }));
      }),
      { threshold: 0.1 }
    );
    Object.values(refs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const r = (id, delay = 0, extra = '') => ({
    ref: (el) => { refs.current[id] = el; },
    'data-id': id,
    className: `transform transition-all duration-700 ${visible[id] ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'} ${extra}`,
    style: { transitionDelay: `${delay}s` },
  });

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio contact from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setFormStatus(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="bg-slate-50 px-4 py-12 font-sans sm:px-6 sm:py-16 md:px-8 md:py-20">

      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-stretch gap-12 min-[993px]:flex-row min-[993px]:items-center min-[993px]:gap-16">

        {/* Left */}
        <div className="min-w-0 flex-1">

          <p {...r('eyebrow', 0, 'mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700')}>Let's Collaborate</p>

          <h1 {...r('heading', 0.1, 'mb-4 text-3xl font-bold text-neutral-900 sm:text-4xl')}>
            Get In Touch<span className="text-violet-700">.</span>
          </h1>

          <p {...r('desc', 0.2, 'mb-8 max-w-[480px] text-base leading-relaxed text-neutral-600')}>
            Great ideas start with conversation. Let's turn your vision into
            reality — reach out today!
          </p>

          <div {...r('links', 0.3, 'mb-6 flex flex-col gap-4')}>
            <a href={`mailto:${contactEmail}`} className="group flex min-w-0 items-center gap-4 rounded-xl border border-transparent bg-white px-4 py-3.5 text-neutral-900 shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-700/25 hover:shadow-lg">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-700/10 text-violet-700 transition-colors group-hover:bg-violet-700/15">
                <FaEnvelope />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[0.68rem] font-bold uppercase leading-none tracking-widest text-neutral-400">Email</span>
                <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm font-medium transition-colors group-hover:text-violet-700">{contactEmail}</span>
              </div>
              <button
                className="flex shrink-0 items-center rounded-md border border-violet-700/20 p-2 text-xs leading-none text-neutral-400 opacity-60 transition-all hover:border-violet-700/55 hover:text-violet-700 sm:opacity-0 sm:group-hover:opacity-60"
                onClick={(e) => { e.preventDefault(); handleCopy(contactEmail, 'email'); }}
                aria-label="Copy email"
              >
                {copied === 'email' ? <FaCheck /> : <FaCopy />}
              </button>
            </a>

            <a href="tel:+9779869457208" className="group flex min-w-0 items-center gap-4 rounded-xl border border-transparent bg-white px-4 py-3.5 text-neutral-900 shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-700/25 hover:shadow-lg">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-700/10 text-violet-700 transition-colors group-hover:bg-violet-700/15">
                <FaPhone />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[0.68rem] font-bold uppercase leading-none tracking-widest text-neutral-400">Phone</span>
                <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm font-medium transition-colors group-hover:text-violet-700">+977 9869457208</span>
              </div>
              <button
                className="flex shrink-0 items-center rounded-md border border-violet-700/20 p-2 text-xs leading-none text-neutral-400 opacity-60 transition-all hover:border-violet-700/55 hover:text-violet-700 sm:opacity-0 sm:group-hover:opacity-60"
                onClick={(e) => { e.preventDefault(); handleCopy('+9779869457208', 'phone'); }}
                aria-label="Copy phone"
              >
                {copied === 'phone' ? <FaCheck /> : <FaCopy />}
              </button>
            </a>
          </div>

          <p {...r('avail', 0.4, 'mb-6 flex items-center gap-2 text-sm text-neutral-600')}>
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" />
            Available for freelance &amp; full-time opportunities
          </p>

          <div {...r('social', 0.5, 'mb-7 flex flex-wrap gap-3')}>
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-[var(--social-color)] hover:text-[var(--social-color)] hover:shadow-md"
                aria-label={s.label}
                title={s.label}
                style={{ '--social-color': s.color }}
              >
                {s.icon}
                <span>{s.label}</span>
              </a>
            ))}
          </div>


         {/* uploading resume  */}
          <div {...r('resume', 0.6, '')}>
            <a
              href={`${base}resume/Sunil_Pandey_CV.pdf`} 
              download
              className="inline-flex items-center gap-2 rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-700/30 transition-all hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-xl"
            >
              <FaDownload />
              Download Resume
            </a>
          </div>

        </div>

        {/* Right: image ✅ fixed */}
        <div {...r('image', 0.35, 'order-first flex flex-1 justify-center min-[993px]:order-none')}>
          <div className="relative h-[clamp(230px,65vw,400px)] w-[clamp(230px,65vw,400px)]">
            <div className="absolute inset-0 rounded-full border-2 border-fuchsia-400 opacity-30" />
            <div className="absolute inset-5 rounded-full border-2 border-white bg-white shadow-2xl" />
            <div className="absolute inset-[30px] overflow-hidden rounded-full bg-slate-100">
              <img
                className="h-full w-full object-cover"
                src={`${base}images/contact.png`}
                alt="Sunil Pandey — Frontend Developer"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Form */}
      <div {...r('form', 0.15, 'mx-auto mt-12 max-w-[1100px] rounded-2xl border border-neutral-100 bg-white p-5 shadow-lg sm:mt-20 sm:p-8 md:p-12')}>
        <div className="mb-8">
          <h2 className="mb-1 text-2xl font-bold text-neutral-900 sm:text-3xl">
            Send a Message<span className="text-violet-700">.</span>
          </h2>
          <p className="text-sm text-neutral-500 sm:text-base">
            Fill out the form and I'll get back to you within 24 hours.
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500" htmlFor="cf-name">Your Name</label>
              <input
                className="w-full min-w-0 resize-none rounded-lg border-[1.5px] border-neutral-200 bg-neutral-50 px-4 py-3 text-[15px] text-neutral-900 outline-none transition focus:border-violet-700 focus:bg-white focus:ring-4 focus:ring-violet-700/10"
                id="cf-name"
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500" htmlFor="cf-email">Your Email</label>
              <input
                className="w-full min-w-0 resize-none rounded-lg border-[1.5px] border-neutral-200 bg-neutral-50 px-4 py-3 text-[15px] text-neutral-900 outline-none transition focus:border-violet-700 focus:bg-white focus:ring-4 focus:ring-violet-700/10"
                id="cf-email"
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500" htmlFor="cf-message">Message</label>
            <textarea
              className="w-full min-w-0 resize-y rounded-lg border-[1.5px] border-neutral-200 bg-neutral-50 px-4 py-3 text-[15px] text-neutral-900 outline-none transition focus:border-violet-700 focus:bg-white focus:ring-4 focus:ring-violet-700/10"
              id="cf-message"
              name="message"
              rows={5}
              placeholder="Tell me about your project or opportunity..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 self-start rounded-lg bg-violet-700 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-violet-700/30 transition-all hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-xl sm:w-auto"
          >
            <><FaPaperPlane /> Open Email App</>
          </button>

          {formStatus && (
            <p className="mt-1 text-sm text-neutral-600" role="status" aria-live="polite">
              Your email app should open with the message ready to send. If it doesn't,{' '}
              <a className="font-semibold text-violet-700 hover:underline" href={formStatus}>open the email draft</a>.
            </p>
          )}
        </form>
      </div>

    </section>
  );
};

export default Contact;