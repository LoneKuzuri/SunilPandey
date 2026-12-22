import React, { useEffect, useRef, useState } from 'react';
import { FaCheck, FaCopy, FaDownload, FaEnvelope, FaPaperPlane, FaPhone } from 'react-icons/fa';
import SocialIcon from '../components/SocialIcon';
import { siteConfig, socialLinks } from '../data/portfolioData';

const base = import.meta.env.BASE_URL;
const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim() || '';

const Contact = () => {
  const [copied, setCopied] = useState(null);
  const [copyFeedback, setCopyFeedback] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '', company: '' });
  const [formState, setFormState] = useState({ status: 'idle', mailtoUrl: '', message: '' });
  const [visible, setVisible] = useState(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      return { intro: true, image: true, form: true };
    }
    return {};
  });
  const refs = useRef({});
  const copyTimerRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.id;
            setVisible((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    Object.values(refs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const reveal = (id, delay = 0, extra = '') => ({
    ref: (el) => {
      refs.current[id] = el;
    },
    'data-id': id,
    className: `transform transition-all duration-500 ${
      visible[id] ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
    } ${extra}`,
    style: { transitionDelay: `${delay}s` },
  });

  const handleCopy = async (text, type, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setCopyFeedback(`${label} copied to clipboard.`);
    } catch {
      setCopied(null);
      setCopyFeedback(`Could not copy automatically. Please copy manually: ${text}`);
    }
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopied(null);
      setCopyFeedback('');
    }, 2500);
  };

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const buildMessageText = () =>
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot check: bots fill hidden fields; silently succeed without sending
    if (formData.company) {
      setFormState({
        status: 'sent',
        mailtoUrl: '',
        message: 'Thanks for reaching out!',
      });
      return;
    }

    const subject = `Portfolio contact from ${formData.name}`;
    const body = buildMessageText();
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (formEndpoint) {
      setFormState({ status: 'submitting', mailtoUrl, message: '' });
      try {
        const response = await fetch(formEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        setFormState({
          status: 'sent',
          mailtoUrl: '',
          message: 'Message sent! Thanks for reaching out — I will get back to you soon.',
        });
        setFormData({ name: '', email: '', message: '', company: '' });
      } catch {
        setFormState({
          status: 'error',
          mailtoUrl,
          message: 'Could not send right now. Please open the draft in your email app or copy it below.',
        });
      }
      return;
    }

    setFormState({
      status: 'draft',
      mailtoUrl,
      message: '',
    });
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = () => {
    const draft = `To: ${siteConfig.email}\nSubject: Portfolio contact from ${formData.name || 'Visitor'}\n\n${buildMessageText()}`;
    handleCopy(draft, 'draft', 'Message draft');
  };

  const isSubmitting = formState.status === 'submitting';

  return (
    <main
      id="contact"
      className="bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100"
    >
      <div className="mx-auto w-full max-w-[1100px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col items-stretch gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Left */}
          <div {...reveal('intro', 0, 'min-w-0 flex-1')}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-400">
              Let&apos;s Collaborate
            </p>
            <h1 className="mb-4 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-5xl">
              Get In Touch<span className="text-violet-700 dark:text-violet-400">.</span>
            </h1>
            <p className="mb-8 max-w-[480px] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Great ideas start with a conversation. Reach out directly by email, phone, or social
              links below.
            </p>

            {/* Contact cards: sibling <a> and <button> (valid HTML & accessible) */}
            <div className="mb-6 flex flex-col gap-4">
              <div className="flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white px-3 py-3.5 shadow-sm transition-all hover:border-violet-700/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-400/40 sm:gap-3 sm:px-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-3 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:text-slate-100 dark:focus-visible:outline-violet-400 sm:gap-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-700/10 text-violet-700 transition-colors group-hover:bg-violet-700/15 dark:bg-violet-400/15 dark:text-violet-300">
                    <FaEnvelope aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[0.68rem] font-bold uppercase leading-none tracking-widest text-slate-500 dark:text-slate-400">
                      Email
                    </span>
                    <span className="truncate text-[13px] font-medium transition-colors group-hover:text-violet-700 dark:group-hover:text-violet-400 sm:text-sm">
                      {siteConfig.email}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(siteConfig.email, 'email', 'Email address')}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-violet-700/50 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-violet-400/50 dark:hover:bg-violet-400/10 dark:hover:text-violet-300 dark:focus-visible:outline-violet-400"
                >
                  {copied === 'email' ? (
                    <FaCheck className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <FaCopy aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white px-3 py-3.5 shadow-sm transition-all hover:border-violet-700/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-400/40 sm:gap-3 sm:px-4">
                <a
                  href={siteConfig.phoneHref}
                  className="group flex min-w-0 flex-1 items-center gap-3 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:text-slate-100 dark:focus-visible:outline-violet-400 sm:gap-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-700/10 text-violet-700 transition-colors group-hover:bg-violet-700/15 dark:bg-violet-400/15 dark:text-violet-300">
                    <FaPhone aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[0.68rem] font-bold uppercase leading-none tracking-widest text-slate-500 dark:text-slate-400">
                      Phone
                    </span>
                    <span className="truncate text-[13px] font-medium transition-colors group-hover:text-violet-700 dark:group-hover:text-violet-400 sm:text-sm">
                      {siteConfig.phoneDisplay}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(siteConfig.phoneDisplay.replace(/\s+/g, ''), 'phone', 'Phone number')}
                  aria-label="Copy phone number"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-violet-700/50 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-violet-400/50 dark:hover:bg-violet-400/10 dark:hover:text-violet-300 dark:focus-visible:outline-violet-400"
                >
                  {copied === 'phone' ? (
                    <FaCheck className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <FaCopy aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {copyFeedback}
            </p>

            <p className="mb-6 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
              {siteConfig.availability}
            </p>

            <div className="mb-7 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-violet-700/50 hover:text-violet-700 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-violet-300 dark:focus-visible:outline-violet-400"
                >
                  <SocialIcon id={social.id} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>

            <a
              href={siteConfig.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500 dark:focus-visible:outline-violet-400"
            >
              <FaDownload aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {/* Right portrait */}
          <div {...reveal('image', 0.1, 'order-first flex flex-1 justify-center lg:order-none lg:justify-end')}>
            <div className="relative h-[clamp(220px,55vw,360px)] w-[clamp(220px,55vw,360px)]">
              <div
                className="absolute inset-0 rounded-full border-2 border-violet-700/20 dark:border-violet-400/35"
                aria-hidden="true"
              />
              <div
                className="absolute inset-4 rounded-full border-2 border-white bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/50"
                aria-hidden="true"
              />
              <div className="absolute inset-6 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <img
                  className="h-full w-full object-cover"
                  src={`${base}images/contact.webp`}
                  alt="Sunil Pandey outdoors by a mountain lake in Nepal"
                  width="360"
                  height="360"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form (uses VITE_FORM_ENDPOINT when set, otherwise mailto draft + copy fallback) */}
        <section
          {...reveal(
            'form',
            0.15,
            'mt-14 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:mt-20 sm:p-8 lg:p-12'
          )}
          aria-labelledby="contact-form-heading"
        >
          <div className="mb-8">
            <h2
              id="contact-form-heading"
              className="mb-1 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl"
            >
              Send a Message<span className="text-violet-700 dark:text-violet-400">.</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              {formEndpoint
                ? 'Send a direct message below and I will reply by email.'
                : 'Fill out the fields below to open a pre-filled draft in your email app — or copy the draft to send from any webmail client.'}
            </p>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            {/* Honeypot anti-spam field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="cf-company">Company</label>
              <input
                id="cf-company"
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-2">
                <label
                  className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                  htmlFor="cf-name"
                >
                  Your Name
                </label>
                <input
                  id="cf-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Alex Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full min-w-0 rounded-lg border-[1.5px] border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-700 focus:bg-white focus:ring-4 focus:ring-violet-700/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-violet-400 dark:focus:bg-slate-950 dark:focus:ring-violet-400/20"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <label
                  className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                  htmlFor="cf-email"
                >
                  Your Email
                </label>
                <input
                  id="cf-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full min-w-0 rounded-lg border-[1.5px] border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-700 focus:bg-white focus:ring-4 focus:ring-violet-700/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-violet-400 dark:focus:bg-slate-950 dark:focus:ring-violet-400/20"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <label
                className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                htmlFor="cf-message"
              >
                Message
              </label>
              <textarea
                id="cf-message"
                name="message"
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full min-w-0 resize-y rounded-lg border-[1.5px] border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-700 focus:bg-white focus:ring-4 focus:ring-violet-700/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-violet-400 dark:focus:bg-slate-950 dark:focus:ring-violet-400/20"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-violet-700 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-violet-600 dark:hover:bg-violet-500 dark:focus-visible:outline-violet-400 sm:w-auto sm:text-base"
              >
                <FaPaperPlane aria-hidden="true" />
                {isSubmitting ? 'Sending...' : formEndpoint ? 'Send Message' : 'Open Email App'}
              </button>
              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-[1.5px] border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-violet-700/50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-violet-300 dark:focus-visible:outline-violet-400 sm:w-auto sm:text-base"
              >
                {copied === 'draft' ? (
                  <>
                    <FaCheck className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Draft Copied
                  </>
                ) : (
                  <>
                    <FaCopy aria-hidden="true" />
                    Copy Message Draft
                  </>
                )}
              </button>
            </div>

            {formState.status === 'sent' && (
              <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-400" role="status" aria-live="polite">
                {formState.message}
              </p>
            )}

            {formState.status === 'error' && (
              <p className="mt-1 text-sm text-rose-700 dark:text-rose-400" role="alert">
                {formState.message}{' '}
                <a className="font-semibold underline" href={formState.mailtoUrl}>
                  Open email draft
                </a>
                .
              </p>
            )}

            {formState.status === 'draft' && formState.mailtoUrl && (
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300" role="status" aria-live="polite">
                If your email app didn&apos;t open automatically,{' '}
                <a
                  className="font-semibold text-violet-700 hover:underline dark:text-violet-400"
                  href={formState.mailtoUrl}
                >
                  click here to open the draft
                </a>{' '}
                or use &ldquo;Copy Message Draft&rdquo;.
              </p>
            )}
          </form>
        </section>
      </div>
    </main>
  );
};

export default Contact;
