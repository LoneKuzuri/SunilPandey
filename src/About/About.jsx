import React from 'react';
import { ArrowUpRight, GraduationCap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => (
  <section className="about-section" id="about">
    <div className="about-copy">
      <p className="section-eyebrow">A LITTLE ABOUT ME</p>
      <h2 className="section-title">Curious by nature.<br /><em>Builder by choice.</em></h2>
      <div className="about-body">
        <p>
          I'm Sunil Pandey, a Nepal-based full-stack developer and UI/UX designer.
          With a background in computer science, I enjoy bringing together clear
          design, thoughtful engineering, and an understanding of the people
          who use the products we build.
        </p>
        <p>
          At Corpola Tech, I work across modern web applications — from shaping
          interfaces to building backend services and working with data. I care
          about the details users notice and the foundations they don't.
        </p>
        <p>
          Beyond product work, I'm involved in Nepal's open-tech community.
          Through community learning and events, I've helped create opportunities
          for more than 500 students to explore technology and open knowledge.
        </p>
      </div>
      <Link to="/about" className="about-link">More about my journey <ArrowUpRight size={16} /></Link>
    </div>

    <aside className="about-aside">
      <div className="about-note">
        <span className="about-note-icon"><GraduationCap size={20} /></span>
        <div><strong>Computer Science</strong><small>B.Sc. CSIT · Tribhuvan University</small></div>
      </div>
      <div className="about-note">
        <span className="about-note-icon"><Users size={20} /></span>
        <div><strong>Open Tech Community</strong><small>Community learning &amp; open knowledge</small></div>
      </div>
      <div className="about-quote">
        <span>“</span>
        <p>Good technology should feel useful, intuitive, and considered.</p>
        <small>MY APPROACH TO BUILDING</small>
      </div>
    </aside>
  </section>
);

export default About;