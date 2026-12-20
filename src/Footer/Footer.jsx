import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-main">
      <div>
        <p className="footer-eyebrow">HAVE A GOOD IDEA?</p>
        <h2>Let's make<br /><em>something meaningful.</em></h2>
      </div>
      <Link to="/contact" className="footer-cta">Start a conversation <ArrowUpRight size={18} /></Link>
    </div>

    <div className="footer-bottom">
      <Link to="/" className="footer-brand">SP<span>.</span> <small>Sunil Pandey</small></Link>
      <p>Building thoughtful digital experiences from Nepal.</p>
      <div className="footer-socials">
        <a href="https://github.com/LoneKuzuri" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
        <a href="https://www.linkedin.com/in/sunil-pandey-242a782a0/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
        <a href="mailto:pandeysuneel208@gmail.com" aria-label="Email"><Mail size={17} /></a>
      </div>
      <span className="footer-copyright">© {new Date().getFullYear()} Sunil Pandey</span>
    </div>
  </footer>
);

export default Footer;