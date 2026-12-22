import React from 'react';
import { FaGithub, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
  instagram: FaInstagram,
};

const SocialIcon = ({ id, className = '' }) => {
  const Icon = iconMap[id];
  return Icon ? <Icon className={className} aria-hidden="true" /> : null;
};

export default SocialIcon;
