const base = import.meta.env.BASE_URL;

const projects = [
  {
    id: 'taskflow',
    image: `${base}images/taskflow.avif`,
    title: 'TaskFlow',
    description: 'Task management system with drag-and-drop, real-time collaboration, and responsive layout.',
    details:
      'TaskFlow is a task management workspace built to make organizing work straightforward. Users can manage tasks with drag-and-drop interactions and collaborate in real time, while the responsive layout keeps the experience usable across screen sizes.',
    highlights: [
      'Drag-and-drop task management',
      'Real-time collaboration',
      'Responsive layout',
    ],
    websiteUrl: null,
  },
  {
    id: 'ecocart',
    image: `${base}images/ecoCart.avif`,
    title: 'EcoCart',
    description: 'E-commerce platform promoting eco-friendly products with payment integration.',
    details:
      'EcoCart is an e-commerce experience for discovering and shopping for eco-friendly products. It brings a sustainability-focused product catalogue together with an integrated payment flow.',
    highlights: [
      'E-commerce experience for eco-friendly products',
      'Product discovery and browsing',
      'Payment integration',
    ],
    websiteUrl: null,
  },
  {
    id: 'eventplanner',
    image: `${base}images/eventPlanner.avif`,
    title: 'EventPlanner',
    description: 'Event planning app to organise and manage events effortlessly.',
    details:
      'EventPlanner is an application for organizing and managing events in one place. Its goal is to make the planning process clear and effortless for event organizers.',
    highlights: [
      'Event planning and organization',
      'Event management in one place',
    ],
    websiteUrl: null,
  },
  {
    id: 'foodiefinder',
    image: `${base}images/FoodBlog.png`,
    title: 'FoodieFinder',
    description: 'Restaurant discovery platform with real-time search, reviews, and ratings.',
    details:
      'FoodieFinder helps people discover restaurants using real-time search and information from reviews and ratings, making it easier to explore dining options.',
    highlights: [
      'Restaurant discovery',
      'Real-time search',
      'Reviews and ratings',
    ],
    websiteUrl: null,
  },
  {
    id: 'himavat',
    image: `${base}images/Himavat.png`,
    title: 'Himalayan Silk Journeys',
    description:
      'A tours & travel website with real stories and proper route tracking for the Himalayan nation of Nepal.',
    details:
      'Himalayan Silk Journeys is a tours and travel website focused on Nepal. It brings together real travel stories and route information to help visitors explore journeys through the Himalayas and discover the experiences the country has to offer.',
    highlights: [
      'Tours and travel in Nepal',
      'Travel stories',
      'Route information for Himalayan journeys',
    ],
    websiteUrl: 'https://lonekuzuri-himalayan-silk-journeys.pandey-sunil.workers.dev/',
  },
];

export default projects;
