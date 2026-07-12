import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 'kabra-logitech',
    company: 'Kabra Logitech Pvt. Ltd.',
    role: 'Front-End Developer',
    duration: 'Oct 2024 – May 2026',
    techStack: [
      'React.js',
      'Context API',
      'Tailwind CSS',
      'REST APIs',
      'JavaScript',
      'Redux-toolkit'
    ],
    responsibilities: [
      'Built scalable frontend features using React.js, Context API, Tailwind CSS, and REST APIs.',
      'Developed reusable UI components for business operations and internal dashboards.',
      'Worked on task management, expense management, and operational modules.',
      'Improved frontend performance using lazy loading, code splitting, and optimization techniques.',
      'Coordinated with backend developers for API integration and production issue fixes.',
    ],
    achievements: [
      'Created 50+ reusable UI components.',
      'Improved load time by around 45%.',
      'Reduced bundle size by around 35%.',
    ],
  },
  {
    id: 'tesseract-dev',
    company: 'Tesseract Technolabs Pvt. Ltd.',
    role: 'React.js Developer',
    duration: 'Jan 2024 – Sep 2024',
    techStack: ['React.js', 'Ant Design', 'Recoil', 'React Hooks', 'REST APIs'],
    responsibilities: [
      'Built modular UI components using React.js, Ant Design, Recoil, Hooks, and REST APIs.',
      'Developed admin and employee dashboards for enterprise-level applications.',
      'Worked on enterprise-level frontend features with complex state management.',
      'Improved UI consistency and performance across the application.',
      'Integrated APIs and handled frontend state management using Recoil.',
    ],
  }
];