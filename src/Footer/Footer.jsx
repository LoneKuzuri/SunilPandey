import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaLinkedinIn, FaGithub, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-neutral-50 px-4 py-12 text-center text-neutral-800 sm:px-8">
      <div>
        <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
          Interested in working together<span className="text-violet-700">?</span>
        </h2>
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="rounded-lg bg-violet-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-violet-800">Get In Touch</Link>
          
          <Link to="/projects" className="rounded-lg border-2 border-neutral-800 bg-transparent px-6 py-3 font-semibold text-neutral-800 transition-colors hover:bg-neutral-800 hover:text-white"
          onClick={() => console.log("Browse Projects clicked")}
          >Browse Projects</Link>
        </div>
      </div>

      <div className="mt-12">
        <div className="mb-4 flex justify-center gap-5 text-2xl">
          <a className="text-neutral-700 transition-colors hover:text-violet-700" aria-label="Instagram" href="https://www.instagram.com/its_me_jhalle?igsh=aDIxbXptN3AwbmNn"><FaInstagram /></a>
          <a className="text-neutral-700 transition-colors hover:text-violet-700" aria-label="LinkedIn" href="https://www.linkedin.com/in/sunil-pandey-242a782a0/"><FaLinkedinIn /></a>
          <a className="text-neutral-700 transition-colors hover:text-violet-700" aria-label="GitHub" href="https://github.com/LoneKuzuri"><FaGithub /></a>
           <a className="text-neutral-700 transition-colors hover:text-violet-700" aria-label="Twitter" href="https://x.com/kchhakhabar69"><FaTwitter /></a>
        </div>
        <p>
          ©2026 All Rights Reserved. <br />
          Made with <span className="text-violet-700">💜</span> by <strong>Sunil Pandey</strong>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
