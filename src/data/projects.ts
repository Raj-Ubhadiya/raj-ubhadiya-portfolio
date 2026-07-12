import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'discipline-os',
    title: 'DisciplineOS AI',
    description:
      'A discipline and productivity platform with goals, habits, focus sessions, AI planner, accountability partners, and analytics.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Prisma',
      'JWT',
    ],
    features: [
      'Goals and habits tracking',
      'Focus sessions with timer',
      'Distraction logging',
      'AI-powered planner',
      'Accountability partners',
      'Reminders system',
      'Daily reflections',
      'Analytics & focus score',
    ],
    image: '/images/projects/discipline-os.webp',
    liveUrl: 'https://disciplineos-ai.vercel.app/',
    featured: true,
  },
  {
    id: 'tile-inventory',
    title: 'Tile Inventory Management System',
    description:
      'A full-stack inventory management system for tile businesses with categories, tiles, transactions, purchase bills, filters, analytics, and authentication.',
    techStack: [
      'Next.js 15',
      'MongoDB',
      'Mongoose',
      'Tailwind CSS',
      'Clerk Auth',
      'Shadcn UI',
    ],
    features: [
      'Category CRUD operations',
      'Tile add/view with DataTable',
      'Inventory filtering system',
      'Buy/sell transactions tracking',
      'Purchase bills with multiple items',
      'Supplier planning module',
      'Analytics dashboard',
      'Pagination & search',
      'Clerk authentication',
      'Modern dashboard layout',
    ],
    image: '/images/projects/tile-inventory.webp',
    liveUrl: 'https://inventify.netlify.app/',
    featured: true,
  }
];
