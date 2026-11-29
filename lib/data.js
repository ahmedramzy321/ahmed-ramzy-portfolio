// cSpell:ignore ahmed ramzy mosallam gharbia laravel ecommerce freshcart kanban quizmaster contacthub nextjs dotnet mysql postgresql postman sanctum ahmedramzy

// The static export for GitHub Pages is served from /<repo>/, so plain <a href>
// links need the base path prefixed. next/image adds it on its own.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const profile = {
  name: 'Ahmed Ramzy',
  fullName: 'Ahmed Ramzy Mohamed Mosallam',
  location: 'Gharbia, Egypt',
  email: 'ahmedramzy2012006@gmail.com',
  phone: '+20 122 837 4455',
  github: 'https://github.com/ahmedramzy321',
  linkedin: 'https://linkedin.com/in/ahmed-ramzy-mosallam',
  facebook: 'https://www.facebook.com/share/1CSRELWrWL/',
  cv: {
    en: `${BASE}/cv/Ahmed-Ramzy-CV-EN.pdf`,
    ar: `${BASE}/cv/Ahmed-Ramzy-CV-AR.pdf`,
  },
  photo: `${BASE}/photo.jpg`,
};

// Logo keys resolve in components/TechLogo.jsx (simple-icons).
export const marqueeLogos = [
  'react',
  'typescript',
  'javascript',
  'laravel',
  'php',
  'dotnet',
  'mysql',
  'postgresql',
  'tailwind',
  'redux',
  'git',
  'docker',
  'linux',
  'vite',
  'nextjs',
  'postman',
  'bootstrap',
];

// Language-neutral project facts. Names/descriptions live in i18n.js, keyed by id.
export const projectsMeta = [
  {
    id: 'ecommerce',
    url: 'https://github.com/ahmedramzy321/Management-System',
    demo: null,
    image: `${BASE}/projects/ecommerce-cover.png`,
    coverArt: true,
    stack: [
      { label: 'Laravel', logo: 'laravel' },
      { label: 'MVC', logo: null },
      { label: 'MySQL', logo: 'mysql' },
      { label: 'PHP', logo: 'php' },
    ],
    featured: true,
  },
  {
    id: 'school',
    url: 'https://github.com/ahmedramzy321/school-management-system',
    demo: null,
    image: `${BASE}/projects/school-cover.png`,
    coverArt: true,
    stack: [
      { label: 'Laravel 12', logo: 'laravel' },
      { label: 'MySQL', logo: 'mysql' },
      { label: 'SQL Server', logo: null },
      { label: 'Sanctum', logo: null },
    ],
    featured: true,
  },
  {
    id: 'freshcart',
    url: 'https://github.com/ahmedramzy321/FreshCart',
    demo: 'https://freshcart-bay-ten.vercel.app',
    image: `${BASE}/projects/freshcart.jpg`,
    stack: [
      { label: 'Next.js', logo: 'nextjs' },
      { label: 'React', logo: 'react' },
      { label: 'Tailwind CSS', logo: 'tailwind' },
      { label: 'REST API', logo: null },
    ],
    featured: false,
  },
  {
    id: 'kanban',
    url: 'https://github.com/ahmedramzy321/-Kanban',
    demo: 'https://ahmedramzy321.github.io/-Kanban/',
    image: `${BASE}/projects/kanban.jpg`,
    stack: [
      { label: 'TypeScript', logo: 'typescript' },
      { label: 'React', logo: 'react' },
    ],
    featured: false,
  },
  {
    id: 'quizmaster',
    url: 'https://github.com/ahmedramzy321/Quiz-Master',
    demo: 'https://ahmedramzy321.github.io/Quiz-Master/',
    image: `${BASE}/projects/quizmaster.jpg`,
    stack: [
      { label: 'JavaScript', logo: 'javascript' },
      { label: 'OOP', logo: null },
      { label: 'ES6', logo: null },
    ],
    featured: false,
  },
  {
    id: 'contacthub',
    url: 'https://github.com/ahmedramzy321/Contact-Hub-Smart-Contact-Manager',
    demo: 'https://ahmedramzy321.github.io/Contact-Hub-Smart-Contact-Manager/',
    image: `${BASE}/projects/contacthub.jpg`,
    stack: [
      { label: 'JavaScript', logo: 'javascript' },
      { label: 'Bootstrap', logo: 'bootstrap' },
      { label: 'CSS3', logo: 'css' },
    ],
    featured: false,
  },
];
