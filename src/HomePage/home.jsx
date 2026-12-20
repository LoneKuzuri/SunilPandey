import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Code2, MapPin, Palette } from 'lucide-react';
import './home.css';

const base = import.meta.env.BASE_URL;

const Home = () => {
  return (
    <section className="home-section" id="home">
      <div className="home-container">
        <div className="home-copy">
          <div className="hero-status"><span className="status-dot" /> Based in Nepal <i /> Open to meaningful collaborations</div>
          <p className="hero-eyebrow">FULL-STACK DEVELOPER <span> / </span> UI/UX DESIGNER</p>

          <h1 className="hero-title">
            I build digital
            <span> experiences </span>
            with purpose.
          </h1>

          <p className="hero-description">
            I bring ideas to life through thoughtful interfaces and dependable
            software — connecting product thinking, design, and full-stack
            engineering from first sketch to final deployment.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="button-primary">Explore my work <ArrowUpRight size={17} /></Link>
            <Link to="/contact" className="button-secondary">Start a conversation</Link>
          </div>

          <div className="hero-proof">
            <div className="proof-item">
              <span className="proof-number">500<span>+</span></span>
              <span className="proof-label">learners reached through<br />open-tech community work</span>
            </div>
            <div className="proof-divider" />
            <div className="proof-item">
              <span className="proof-number proof-words">End to end</span>
              <span className="proof-label">from interface design<br />to backend delivery</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Portrait of Sunil Pandey">
          <div className="visual-backdrop" />
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="portrait-frame">
            <img src={base + 'images/profile.jpg'} alt="Sunil Pandey" />
            <div className="portrait-caption">
              <span>Sunil Pandey</span>
              <small>Developer · Designer · Builder</small>
            </div>
          </div>
          <div className="floating-card floating-design">
            <span className="floating-icon"><Palette size={17} /></span>
            <span><small>Product mindset</small><strong>Design with intent</strong></span>
          </div>
          <div className="floating-card floating-code">
            <span className="floating-icon"><Code2 size={17} /></span>
            <span><small>Engineering</small><strong>Built to work</strong></span>
          </div>
          <div className="visual-coordinate">27°42' N&nbsp; 85°19' E</div>
        </div>
      </div>

      <a className="scroll-cue" href="#projects" aria-label="Scroll to selected work">
        <span>Scroll to explore</span><ArrowDown size={15} />
      </a>
    </section>
  );
};

export default Home;