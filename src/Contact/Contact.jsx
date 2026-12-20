import React from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import './Contact.css';

const Contact = () => (
  <main className="contact-page">
    <section className="contact-layout">
      <div className="contact-copy">
        <p className="section-eyebrow">LET'S CONNECT</p>
        <h1>Have a project<br />in <em>mind?</em></h1>
        <p className="contact-intro">
          Whether you're exploring an idea, looking for a developer, or simply
          want to exchange thoughts about technology and design, I'd be glad to
          hear from you.
        </p>

        <a className="contact-email-card" href="mailto:pandeysuneel208@gmail.com">
          <span className="contact-email-icon"><Mail size={19} /></span>
          <span><small>EMAIL ME</small><strong>pandeysuneel208@gmail.com</strong></span>
          <ArrowUpRight size={18} />
        </a>

        <a className="contact-email-card" href="tel:+9779869457208">
          <span className="contact-email-icon"><Phone size={18} /></span>
          <span><small>CALL</small><strong>+977 9869457208</strong></span>
          <ArrowUpRight size={18} />
        </a>

        <div className="contact-location"><MapPin size={15} /> Based in Nepal · Working remotely</div>
        <div className="contact-socials">
          <a href="https://github.com/LoneKuzuri" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          <a href="https://www.linkedin.com/in/sunil-pandey-242a782a0/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
        </div>
      </div>

      <aside className="contact-side">
        <div className="contact-side-top">OPEN TO GOOD COLLABORATIONS</div>
        <div className="contact-side-mark">SP<span>.</span></div>
        <h2>Let's build something that matters.</h2>
        <p>Thoughtful design. Solid engineering. Clear communication.</p>
        <div className="contact-side-bottom"><span /> Usually responds within 1–2 working days</div>
      </aside>
    </section>
  </main>
);

export default Contact;