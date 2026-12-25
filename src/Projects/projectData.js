const base = import.meta.env.BASE_URL;

// Optional fields supported by ProjectCard and ProjectDetails:
//   techStack: ['React.js', 'Node.js', ...]
//   githubUrl: 'https://github.com/...'
const projects = [
  {
    id: 'himavat',
    image: `${base}images/himavat.webp`,
    title: 'Himavat',
    subtitle: 'Himalayan Silk Journeys — Nepal Travel Platform',
    category: 'Travel',
    description:
      'A Nepal tours and travel platform featuring private journeys, seasonal trip discovery, and route planning across the Himalayas.',
    details:
      'Himavat (Himalayan Silk Journeys) is a tours and travel website focused on Nepal. It brings together real travel stories, destination search by duration and season, and route information to help visitors plan journeys across the Himalayas.',
    highlights: [
      'Destination, duration, and travel-month discovery bar',
      'Seasonal journey browsing for Nepal (Spring, Monsoon, Autumn, Winter)',
      'Curated travel stories and Himalayan route details',
    ],
    websiteUrl: 'https://lonekuzuri-himalayan-silk-journeys.pandey-sunil.workers.dev/',
  },
  {
    id: 'subhaomenterprises',
    image: `${base}images/subha-om-enterprises.webp`,
    title: 'Subha Om Enterprises',
    subtitle: 'B2B Wholesale Kirana Storefront',
    category: 'E-Commerce',
    description:
      'A wholesale Kirana e-commerce storefront in Nepal with category browsing, MOQ & VAT pricing, and shopping-list restock ordering.',
    details:
      'Subha Om Enterprises is a wholesale Kirana store in Nepal built for shopkeepers restocking inventory. It streamlines bulk ordering through organized product categories, transparent MOQ and VAT pricing, shopping lists, and direct WhatsApp order confirmation.',
    highlights: [
      'Wholesale catalog with category navigation and product search',
      'Shopping-list restock workflow with MOQ and VAT-compliant pricing',
      'Instant B2B order confirmation via WhatsApp',
    ],
    websiteUrl: 'https://subha-om-enterprises.vercel.app/',
  },
  {
    id: 'lms',
    image: `${base}images/lms.png`,
    title: 'Learning Management System',
    subtitle: 'Corporate Learning Management System',
    category: 'Web App',
    description:
      'Corporate learning platform for managing courses, training progress, assessments, and role-based access.',
    details:
      'A corporate Learning Management System for organizing training content and employee learning activities. The platform supports course and user management, progress tracking, assessments, and role-based access within a responsive, accessible interface.',
    highlights: [
      'Course and training management',
      'Learning progress and assessment tracking',
      'Role-based access control',
    ],
    websiteUrl: null,
  },
  {
    id: 'foodiefinder',
    image: `${base}images/foodieFinder.avif`,
    title: 'FoodieFinder',
    subtitle: 'Restaurant Discovery Platform',
    category: 'Web App',
    description:
      'Restaurant discovery platform with map-based search, category filters, reviews, and star ratings.',
    details:
      'FoodieFinder helps people discover restaurants using real-time search, map pins, dietary filters, and community ratings, making it easier to explore nearby dining options.',
    highlights: [
      'Restaurant discovery with interactive map view',
      'Real-time search and category filters',
      'Community reviews and star ratings',
    ],
    websiteUrl: null,
  },
  {
    id: 'eventplanner',
    image: `${base}images/eventPlanner.avif`,
    title: 'EventPlanner',
    subtitle: 'Timeline & Schedule Organizer',
    category: 'Web App',
    description:
      'Event planning app to organize timelines, schedules, and recurring events in one place.',
    details:
      'EventPlanner is an application for organizing and managing events in one place. Its timeline view makes scheduling and coordinating plans clear and effortless for organizers.',
    highlights: [
      'Visual timeline and schedule planning',
      'Centralized event management in one workspace',
    ],
    websiteUrl: null,
  },
];

export default projects;
