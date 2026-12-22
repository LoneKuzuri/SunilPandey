export const siteConfig = {
  name: 'Sunil Pandey',
  brand: 'Sunil',
  role: 'Full-Stack Developer & UI/UX Designer',
  location: 'Nepal',
  email: 'pandeysuneel208@gmail.com',
  phoneDisplay: '+977 9869457208',
  phoneHref: 'tel:+9779869457208',
  resumePath: `${import.meta.env.BASE_URL}resume/Sunil_Pandey_CV.pdf`,
  availability: 'Available for freelance & full-time opportunities',
};

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/LoneKuzuri',
    color: '#1f2937',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sunil-pandey-242a782a0/',
    color: '#0a66c2',
  },
  {
    id: 'twitter',
    label: 'Twitter',
    href: 'https://x.com/kchhakhabar69',
    color: '#0284c7',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/its_me_jhalle?igsh=aDIxbXptN3AwbmNn',
    color: '#c13584',
  },
];

// Reverse-chronological order, aligned with public/resume/Sunil_Pandey_CV.pdf
export const experienceData = [
  {
    id: 'corpola-tech',
    company: 'Corpola Tech',
    role: 'Full Stack Developer',
    companyLabel: '@ Corpola Tech Pvt. Ltd.',
    date: 'Aug 2025 – Present',
    location: 'Kathmandu, Nepal',
    type: 'Current',
    points: [
      'Developed and maintained a Corporate Learning Management System, contributing to both frontend and backend development.',
      'Built APIs, managed PostgreSQL databases, and implemented authentication and access-control features as part of full-stack development.',
      'Performed debugging and testing while collaborating with developers, QA, and project managers to deliver reliable releases on schedule.',
    ],
  },
  {
    id: 'fourbit-tech',
    company: 'FourBit Technology',
    role: 'React Developer Intern',
    companyLabel: '@ FourBit Technology',
    date: 'Feb – May 2025',
    location: 'Rupandehi, Nepal',
    type: 'Internship',
    points: [
      'Developed and contributed to frontend applications using React.js, applying practical web development skills during the internship.',
      'Collaborated with the development team on assigned projects with clear communication, teamwork, and problem-solving.',
      'Completed assigned tasks within deadlines while gaining hands-on experience in professional software development workflows.',
    ],
  },
];

export const skillsData = [
  {
    title: 'Frontend',
    items: ['JavaScript', 'React.js', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    title: 'Backend & Tools',
    items: ['Node.js', 'PostgreSQL', 'Git & GitHub', 'GitLab', 'Docker', 'Agile / Scrum'],
  },
  {
    title: 'Web Design',
    items: ['UI/UX Design', 'Responsive Design', 'Wireframing', 'User Research'],
  },
  {
    title: 'Soft Skills',
    items: ['Effective Communication', 'Collaboration', 'Commitment', 'Leadership'],
  },
];

export const educationData = [
  {
    degree: 'BSc. Computer Science & Information Technology',
    institution: 'Tribhuvan University (Bhairahawa Multiple Campus)',
    date: '2019 – 2025',
    location: 'Rupandehi, Nepal',
  },
  {
    degree: 'Intermediate (+2) — Science',
    institution: 'National School of Sciences',
    date: '2017 – 2019',
    location: 'Kathmandu, Nepal',
  },
];

export const volunteeringData = {
  role: 'Community Organizer & Workshop Lead',
  organization: 'Open Tech Community',
  organizationUrl: 'https://www.facebook.com/opentechcommunity/',
  date: 'Aug 2025 – Present',
  location: 'Kathmandu, Nepal',
  summary:
    'Helped up-skill over 500 local tech students through workshops, meetups, and open-source bootcamps.',
  points: [
    'Conducted Prompt Engineering sessions helping participants apply AI tools effectively.',
    'Organized and facilitated online and in-person technology meetups for students and builders.',
    'Supported Open Source Bootcamps encouraging collaboration and first contributions.',
  ],
};
